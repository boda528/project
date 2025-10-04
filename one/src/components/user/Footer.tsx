export default function Footer() {
  return (
    <footer className="bg-[#111] mt-auto py-6 px-6">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 max-w-6xl mx-auto text-gray-400 text-sm">
        <div>
          <h3 className="text-green-500 text-base mb-2">
            AI Employment Analyzer
          </h3>
          <p>
            Call now:{" "}
            <span className="text-green-400">(+20) 109-949-4799</span>
          </p>
          <p>texttexttexttexttext...</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Quick Link</h4>
          <ul className="space-y-1">
            <li><a href="#" className="hover:text-green-500">About</a></li>
            <li><a href="#" className="hover:text-green-500">Contact</a></li>
            <li><a href="#" className="hover:text-green-500">Pricing</a></li>
            <li><a href="#" className="hover:text-green-500">Blog</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Candidate</h4>
          <ul className="space-y-1">
            <li><a href="#" className="hover:text-green-500">Browse Jobs</a></li>
            <li><a href="#" className="hover:text-green-500">Browse Employers</a></li>
            <li><a href="#" className="hover:text-green-500">Dashboard</a></li>
            <li><a href="#" className="hover:text-green-500">Saved Jobs</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Employers</h4>
          <ul className="space-y-1">
            <li><a href="#" className="hover:text-green-500">Post a Job</a></li>
            <li><a href="#" className="hover:text-green-500">Browse Candidates</a></li>
            <li><a href="#" className="hover:text-green-500">Dashboard</a></li>
            <li><a href="#" className="hover:text-green-500">Applications</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-2">Support</h4>
          <ul className="space-y-1">
            <li><a href="#" className="hover:text-green-500">FAQs</a></li>
            <li><a href="#" className="hover:text-green-500">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-green-500">Terms & Conditions</a></li>
          </ul>
        </div>
      </div>
      <p className="text-center text-gray-600 text-xs mt-6 border-t border-gray-800 pt-3">
        © 2025 AI Employment Analyzer. All Rights Reserved.
      </p>
    </footer>
  );
}
