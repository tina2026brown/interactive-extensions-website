// brings in from the components
import Button from "./Button";
import Toggle from "./Toggle";

// chooses data to display & functions to call
export default function Card({
  logo,
  name,
  description,
  isActive,
  onToggle,
  onRemove,
}) {

    return (
      <div className="card">
        <div className="card-top">
          <img src={logo} alt="" />
          <div>
            <h3>{name}</h3>
            <p>{description}</p>
          </div>
        </div>
        <div className="card-bottom">
          <Button onClick={onRemove}>Remove</Button>
          <Toggle
            checked={isActive}
            onChange={onToggle}
            label={`Toggle ${name}`}
          />
        </div>
      </div>
    );
}
