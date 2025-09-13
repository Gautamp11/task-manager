export default function Button({ children, onclick }) {
  return (
    <button className="bg-white p-6 rounded-md text-black hover:bg-amber-50 hover:text-black">
      {children}
    </button>
  );
}
