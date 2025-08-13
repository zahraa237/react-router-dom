import { useState } from "react";
import { useNavigate } from "react-router";

const MailboxForm = ({ mailboxes, addBox }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    _id: mailboxes.length + 1,
    size: "",
    owner: "",
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    addBox(formData);
    navigate("/mailboxes");
  };
  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };
  return (
    <>
      <h1>New Mailbox</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="owner">Enter a boxholder</label>
        <input
          type="text"
          name="owner"
          id="owner"
          onChange={handleChange}
          value={formData.owner}
        />
        <label htmlFor="swner">Select a box size</label>
        <select name="size" id="size" onChange={handleChange}>
          <option value="small">small</option>
          <option value="medium">medium</option>
          <option value="large">large</option>
        </select>

        <input type="submit" value="submit" />
      </form>
    </>
  );
};

export default MailboxForm;
