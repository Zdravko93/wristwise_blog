export default function Footer() {
  return (
    <footer className="mt-24 border-t py-12">
      <div className="mx-auto max-w-5xl px-4 grid gap-10 md:grid-cols-3">
        {/* Brand */}
        <div>
          <h3 className="font-semibold">Wristwise</h3>
          <p className="mt-2 text-sm text-gray-500">
            Modern watch editorial & guides.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-sm font-semibold">Explore</h4>
          <ul className="mt-3 space-y-2 text-sm text-gray-600">
            <li>Reviews</li>
            <li>Buying Guides</li>
            <li>Comparisons</li>
          </ul>
        </div>

        {/* Newsletter hint (optional link back) */}
        <div>
          <h4 className="text-sm font-semibold">Stay updated</h4>
          <p className="mt-2 text-sm text-gray-500">
            Get weekly watch insights.
          </p>
        </div>
      </div>

      <div className="mt-10 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Wristwise. All rights reserved.
      </div>
    </footer>
  );
}
