import TextDisplay from "../TextDisplay";

const sampleCode = `function greet(name) {
  console.log("Hello, " + name + "!");
  return true;
}

// Call the function
greet("World");

const data = {
  id: 1,
  name: "Example",
  active: true
};`;

export default function TextDisplayExample() {
  return (
    <div className="h-64">
      <TextDisplay content={sampleCode} showLineNumbers={true} />
    </div>
  );
}
