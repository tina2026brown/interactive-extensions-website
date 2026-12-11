// imports the data and the components card and button
import { useState } from "react";
import data from "../data";
import Card from "../components/Card";
import Button from "../components/Button";

//  same as putting export default at the bottom of the page
export default function Home() {
  // data is placed in state to change
  const [extensions, setExtensions] = useState(data);
  // filter selected: 'all', 'active', or 'inactive'
  const [filter, setFilter] = useState("all");

  // isActive in place for the card with this id
  const handleToggle = (id) => {
    setExtensions(
      // (ext)=extension like (e)=event
      extensions.map((ext) =>
        // ternary operator(my fav)- if it is exactly equal to id ? it isActive(true) : if it is not(false), it is not active,  ...ext is if nothing is true or false it stays the same
        ext.id === id ? { ...ext, isActive: !ext.isActive } : ext,
      ),
    );
  };

  // keep all cards but the one with this id
  // removes one extension from the list
  const handleRemove = (id) => {
    // filters through extensions to see if id is exactly not equal
    setExtensions(extensions.filter((ext) => ext.id !== id));
  };

  // only show the cards that match the selected filter
  const visibleExtensions = extensions.filter((ext) => {
    // extensions where isActive is true stay 
    if (filter === "active")
      return ext.isActive;
    // ! Reverses the boolean so extensions where isActive is false stay 
    if (filter === "inactive")
      return !ext.isActive;
    // returns true for all items & all stay
    return true; // 'all'
  });

  return (
    <div className="container">
      <div className="header">
        <h1>Extensions List</h1>

        {/* setFilter comes from react state, defined in a component */}
        <div className="filters">
          <Button onClick={() => setFilter("active")}>Active</Button>
          <Button onClick={() => setFilter("inactive")}>Inactive</Button>
          <Button onClick={() => setFilter("all")}>Show All</Button>
        </div>
      </div>

      <section className="card-grid">
        {/* maps through array and turns the extension into its own card */}
        {visibleExtensions.map((ext) => (
          <Card
            // route to values through dot notation
            key={ext.id}
            logo={ext.logo}
            name={ext.name}
            description={ext.description}
            // check to see if it's true or false so it can switch toggle on or off, 
            // () has function call later instead of right away
            isActive={ext.isActive}
            onToggle={() => handleToggle(ext.id)}
            onRemove={() => handleRemove(ext.id)}
          />
        ))}
      </section>
    </div>
  );
}