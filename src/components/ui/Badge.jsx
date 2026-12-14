const colors = {
  pink: "bg-pink/20 hover:bg-pink/40",
  blue: "bg-blue/20 hover:bg-blue/40",
  green: "bg-green/20 hover:bg-green/40",
};

function Badge({ color = "pink", children }) {
  return (
    <span className={`inline-block rounded-full px-4 py-2 font-medium text-ink transition-colors ${colors[color]}`}>
      {children}
    </span>
  );
}

export default Badge;