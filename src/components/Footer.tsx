export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="w-full p-4 bg-[#121312] text-white text-start">
      <p>© {year} SF Tech Tracker. All rights reserved.</p>
    </footer>
  )
}
