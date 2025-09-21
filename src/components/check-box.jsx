const Checkbox = ({ label, checked, onChange }) => (
  <div className="flex items-center -mt-4">
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="mr-2 w-4 h-4 custom-checkbox"
    />
    <label className="text-border text-sm">{label}</label>
  </div>
);

export default Checkbox;
