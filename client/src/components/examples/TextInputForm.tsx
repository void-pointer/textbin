import TextInputForm from "../TextInputForm";

export default function TextInputFormExample() {
  return (
    <TextInputForm
      onSubmit={(text) => console.log("Submitted text:", text.substring(0, 100) + "...")}
      isLoading={false}
    />
  );
}
