type SidebarProps = {
  onNavigate: (route: string) => void;
};

export default function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <aside className="sidebar">
      <button onClick={() => onNavigate("home")}>Home</button>
      <button onClick={() => onNavigate("about")}>About</button>
      <button onClick={() => onNavigate("help")}>Help</button>
    </aside>
  );
}
