import style from "./style.module.css";

interface SearchInputProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <>
      <div className={style.inputContainer}>
        <input
          className={style.input}
          type="text"
          placeholder="Pesquisar por título"
          value={value}
          onChange={onChange}
        />
      </div>
    </>
  );
}
