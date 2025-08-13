import { useParams } from "react-router";

const MailboxDetails = (props) => {
  const params = useParams();
  const { mailboxId } = params;
  const selectedBox = props.mailboxes.find(
    (mailbox) => mailbox._id === Number(mailboxId)
  );
  return (
    <>
      {
        <>
          <h2>Details</h2>
          <h3>Boxholder: {selectedBox.owner}</h3>
          <h3>Box Size: {selectedBox.size}</h3>
        </>
      }
    </>
  );
};

export default MailboxDetails;
