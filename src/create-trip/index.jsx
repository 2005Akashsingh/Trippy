import { useEffect, useState, useRef } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { Autocomplete, useJsApiLoader } from "@react-google-maps/api";
import { Input } from "../../../src/components/ui/input.jsx";
import { Button } from "../../../src/components/ui/button.jsx";
import triplogo from "../assets/logo.png";
import { FcGoogle } from "react-icons/fc";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./../components/ui/dialog.jsx";
import {
  AIprompt,
  SelectBudgetOptions,
  TravelOptions,
} from "../constants/options.jsx";
import { chatSession } from "../service/AiModal.jsx";
import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../service/firebase.jsx";
import { useNavigate } from "react-router-dom";



export default function CreateTrip() {
  const autocompleteRef = useRef(null);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    location: "",
    noOfDays: "",
    budget: "",
    traveler: "",
  });

  const [loading, setLoading] = useState(false);

  const handleInputChange = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const [openDailog, setOpenDialog] = useState(false);

  const login = useGoogleLogin({
    onSuccess: (codeResp) => getUserProfile(codeResp),
    onError: (error) => console.log("Login Failed:", error),
  });

  const getUserProfile = (tokenInfo) => {
    axios
      .get(
        `https://www.googleapis.com/oauth2/v3/userinfo?acess_token=${tokenInfo?.access_token}`,
        {
          headers: {
            Authorization: `Bearer ${tokenInfo?.access_token}`,
            Accept: "application/json",
          },
        }
      )
      .then((res) => {
        console.log("User Info:", res?.data);
        localStorage.setItem("user", JSON.stringify(res?.data));
        setOpenDialog(false);
        OnGenerateTrip();
      });
  };

  const SaveAiTrip = async (TripData) => {
    setLoading(true);
    const user = JSON.parse(localStorage.getItem("user"));
    const docId = Date.now().toString();
    await setDoc(doc(db, "AItrip", docId), {
      userSelection: formData,
      tripData: TripData,
      userEmail: user?.email,
      id: docId,
    });
    navigate(`/view-trip/${docId}`);
    setLoading(false);
  };

  const OnGenerateTrip = async () => {
    const user = localStorage.getItem("user");
    if (!user) {
      setOpenDialog(true);
      return;
    }

    const days = Number(formData.noOfDays);
    if (
      !formData.location ||
      !formData.noOfDays ||
      !formData.budget ||
      !formData.traveler
    ) {
      alert("Please fill all the fields");
      return;
    } else if (isNaN(days) || days < 1 || days > 7) {
      alert("Number of days should be greater than 0 and less than 7");
      return;
    }

    setLoading(true);
    const Final_Prompt = AIprompt.replace("{location}", formData?.location)
      .replace("{days}", formData?.noOfDays)
      .replace("{traveller}", formData?.traveler)
      .replace("{budget}", formData?.budget);

    console.log("Final_Prompt", Final_Prompt);
    try {
      const responseText = await chatSession.sendMessage(Final_Prompt);

      // CHECK if responseText exists before using it
      if (!responseText) {
        console.error("No data returned from AI");
        return;
      }
      const cleanJson = responseText
        .replace(/```json/g, "") // Remove starting tag
        .replace(/```/g, "") // Remove ending backticks
        .trim();

      const tripData = JSON.parse(cleanJson);
      console.log("Success:", tripData);
      setLoading(false);
      SaveAiTrip(tripData);
    } catch (err) {
      console.error("Trip Generation failed:", err.message);
    }
  };

  useEffect(() => {
    console.log(formData);
  }, [formData]);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_API_KEY,
    libraries: ["places"],
  });

  return (
    <>
      <div className="px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 mt-10 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold">Tell us your Travel preferences</h2>
        <p className="mt-3 text-gray-500 text-xl">
          Just provide some basic information, and our trip planner will
          generate a customized trip plan based on your preferences.🌴🏞️🚐
        </p>

        <div className="mt-15 flex flex-col gap-9 mx-auto">
          <div>
            <h2 className="text-xl my-3 font-medium">
              What is destination of choice?
            </h2>
            {isLoaded && (
              <Autocomplete
                onLoad={(ref) => (autocompleteRef.current = ref)}
                onPlaceChanged={() => {
                  const place = autocompleteRef.current.getPlace();
                  handleInputChange("location", place?.formatted_address);
                }}
              >
                <input
                  onChange={(e) =>
                    handleInputChange("location", e.target.value)
                  }
                  value={formData.location}
                  type="text"
                  placeholder="Search location"
                  className="border bg-white p-3 rounded w-full"
                />
              </Autocomplete>
            )}
          </div>
          <div>
            <h2 className="text-xl my-3 font-medium">
              How many days are you planning your trip?
            </h2>
            <Input
              value={formData.noOfDays}
              className={"bg-white"}
              type="number"
              placeholder={"Ex.2"}
              onChange={(e) => handleInputChange("noOfDays", e.target.value)}
            />
          </div>

          <div className="max-w-4xl">
            <div>
              <h2 className="text-xl my-3 font-medium">What is Your Budget?</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
                {SelectBudgetOptions.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => handleInputChange("budget", item.title)}
                    className={`p-4 bg-white border rounded-lg hover:shadow-lg cursor-pointer ${
                      formData?.budget === item.title &&
                      "shadow-lg border-black"
                    }`}
                  >
                    <h2 className="text-4xl">{item.icon}</h2>
                    <h2 className="font-bold text-lg">{item.title}</h2>
                    <h2 className="text-sm text-gray-500">{item.desc}</h2>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl my-7 font-medium">
                Who do you plan on traveling with on your next adventure?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
                {TravelOptions.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => handleInputChange("traveler", item.people)}
                    className={`p-4 bg-white border rounded-lg hover:shadow-lg cursor-pointer ${
                      formData?.traveler === item.people &&
                      "shadow-lg border-black"
                    }`}
                  >
                    <h2 className="text-4xl">{item.icon}</h2>
                    <h2 className="font-bold text-lg">{item.title}</h2>
                    <h2 className="text-sm text-gray-500">{item.desc}</h2>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center">
        <Button
          disabled={loading}
          onClick={OnGenerateTrip}
          className="m-10 cursor-pointer"
        >
          {loading ? (
            <AiOutlineLoading3Quarters className="h-7 w-7 animate-spin" />
          ) : (
            " Generate Trip"
          )}
        </Button>

        <Dialog open={openDailog}>
          <DialogContent>
            <DialogHeader>
              <DialogDescription>
                <img className="w-40 rounded-xl" src={triplogo} />
                <h2 className="text-xl text-blue-500 font-bold mt-7">
                  Sign in with Google
                </h2>
                <p>Sign in to app with Google authentication</p>

                <Button onClick={login} className="mt-5 w-full">
                  Sign In with Google <FcGoogle className="h-7 w-7" />
                </Button>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}
