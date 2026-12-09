export default function Topbar() {
  return (
    <div className="topbar">
      <div className="container">
        <span className="tb-left">
          <i className="fas fa-map-marker-alt"></i> Dhaka, Bangladesh
        </span>{' '}
        <span className="tb-right">
          <i className="fas fa-envelope"></i> <a href="mailto:info@tarkhanscl.com">info@tarkhanscl.com</a>
        </span>
      </div>
    </div>
  );
}
