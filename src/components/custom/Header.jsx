import TrippyLogo from '../../assets/logo.png'

import {Button} from '../ui/Button'

const Header = () => {
  return (
    <div className='p-2 shadow-sm flex justify-between items-center'>
        <img src={TrippyLogo} className='h-15 rounded-2xl' alt="" />
        <div>
            <Button>Sing In</Button>
        </div>
    </div>

  )
}

export default Header