// function button onClick, destructuring & 2props values
export default function Button({ children, onClick }) {
  //  connecting button to JS click handler
  return <button onClick={onClick}>{children}</button>;
}
