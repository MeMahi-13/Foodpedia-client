import { Link } from "react-router";
const Footer = () => {
  return (
    
      <footer className="dark:bg-[#123524] bg-white px-6 md:px-20 py-10">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">

    {/* Website Info */}
    <div>
     <Link to="/">
  <h3 className="text-2xl font-bold text-[#123524] dark:text-white hover:underline">
    Foodpedia
  </h3>
</Link>

      <p className="text-[#123524]  dark:text-white mt-2">Your ultimate recipe book—Cook. Eat. Share.</p>
    </div>

    {/* Contact Info */}
    <div>
      <h4 className="text-lg font-semibold text-[#123524] dark:text-white mb-2">Contact Us</h4>
      <p className="text-[#123524]  dark:text-white">Email: support@foodpedia.com</p>
      <p className="text-[#123524]  dark:text-white">Phone: +123 456 7890</p>
    </div>

    {/* Social Media */}
    <div>
      <h4 className="text-lg font-semibold text-[#123524] dark:text-white mb-2">Follow Us</h4>
      <div className="flex gap-4">
        <a href="https://www.facebook.com/profile.php?id=61576264030650" className="text-[#123524]  dark:text-white ">
          <i className="fab fa-facebook fa-lg"></i>
        </a>
        <a href="https://www.instagram.com" className="text-[#123524]  dark:text-white">
          <i className="fab fa-instagram fa-lg"></i>
        </a>
        <a href="https://www.youtube.com" className="text-[#123524] dark:text-white">
          <i className="fab fa-youtube fa-lg"></i>
        </a>
      </div>
    </div>
  </div>

  <hr className="my-6 border-gray-600" />

  <div className="text-center text-gray-400 text-sm">
    &copy; {new Date().getFullYear()} Foodpedia. All rights reserved.
  </div>
</footer>

  );
};

export default Footer;