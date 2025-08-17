type PropType = {
  placeholder: string;
  size: "big" | "small";
  onChange?: (e: any) => void;
};

export function TextInput({ placeholder, size,onChange}: PropType) {
  return (
    <input
      placeholder={placeholder}
      onChange={onChange}
      style={{
        padding: size === "big" ? 20 : 10,
        margin: size === "big" ? 20 : 10,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: "black",
      }}
    ></input>
  );
}
