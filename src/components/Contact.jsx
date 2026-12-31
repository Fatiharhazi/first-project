import '../styles/Contact.css';
import {Link} from'react-router-dom';
function Contact() {
  return (<div className='container'>
    <div className='whatsap'>
        <a href='https://wa.me/212721769197'> <img  src="/Contacts/whatsapp.png" /> </a>
    </div>
    <div className='facebook'><a href='https://www.facebook.com/share/1HiucxQH4z/?mibextid=wwXIfr'> <img src='/Contacts/facebook.png' /> </a></div>
    <div className='instagram'><a href='https://www.instagram.com/fatiha_rhazi_?avpt=MXV2aWE4Z2g3b3pjeA%3D%3D&utm_source=qr'> <img src='/Contacts/instagrame.jpg' /> </a></div>
    </div>
  )
}

export default Contact
