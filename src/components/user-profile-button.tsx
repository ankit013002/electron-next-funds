const UserProfileButton = () => {
  return (
    <div className="dropdown dropdown-end">
      <button
        tabIndex={0}
        className="btn btn-ghost p-0 h-auto rounded-2xl border-2 shadow border-primary hover:bg-primary group active:bg-primary"
        aria-haspopup="menu"
      >
        <div className="flex items-center gap-3 px-2 py-1.5">
          <img
            src="/DefaultPfp.jpg"
            alt="Profile picture"
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
          <div className="text-left leading-tight">
            <div className="text-sm text-primary font-medium group-hover:text-white">
              Jaylon Baptista
            </div>
            <div className="text-xs text-primary group-hover:text-accent-foreground">
              @jaylonbaptista
            </div>
          </div>
        </div>
      </button>

      <ul
        tabIndex={0}
        className="dropdown-content menu bg-accent-background border-2 border-primary rounded-box z-1 w-56 p-2 shadow"
        role="menu"
      >
        <li className="hover:bg-primary">
          <div>Profile</div>
        </li>
        <li className="hover:bg-primary">
          <div>Settings</div>
        </li>
        <li className="hover:bg-primary">
          <div>Log Out</div>
        </li>
      </ul>
    </div>
  );
};

export default UserProfileButton;
