// package installed
import Switch from "react-switch";

// passes props into component
function Toggle({ checked, onChange, label }) {
  return (
    <Switch
      checked={checked}
      onChange={onChange}
      uncheckedIcon={false}
      checkedIcon={false}
      // red  when on
      onColor="#ee5f55"
      // gray  when off
      offColor="#c7c7c7"
      // white circle
      onHandleColor="#ffffff"
      offHandleColor="#ffffff"
      width={56}
      height={30}
      handleDiameter={24}
      boxShadow="none"
      //what the switch controls
      aria-label={label}
    />
  );
}

// exports Toggle
export default Toggle;
