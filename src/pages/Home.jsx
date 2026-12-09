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
      extensions.map((ext) =>
        ext.id === id ? { ...ext, isActive: !ext.isActive } : ext,
      ),
    );
  };

  // keep all cards but the one with this id
  const handleRemove = (id) => {
    setExtensions(extensions.filter((ext) => ext.id !== id));
  };

  // only show the cards that match the selected filter
  const visibleExtensions = extensions.filter((ext) => {
    if (filter === "active") return ext.isActive;
    if (filter === "inactive") return !ext.isActive;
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
        {/* maps through array and turns the extensions object into its own card */}
        {visibleExtensions.map((ext) => (
          <Card
            key={ext.id}
            logo={ext.logo}
            name={ext.name}
            description={ext.description}
            isActive={ext.isActive}
            onToggle={() => handleToggle(ext.id)}
            onRemove={() => handleRemove(ext.id)}
          />
        ))}
      </section>
    </div>
  );
}