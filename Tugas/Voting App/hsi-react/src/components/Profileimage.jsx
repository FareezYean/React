function Profileimage({ name }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return <div className="profile-image">{initials}</div>;
}

export default Profileimage;