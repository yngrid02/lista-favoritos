interface NotifyProps {
  text: string;
}

const Notification: React.FC<NotifyProps> = ({ text }) => {
  if (!text) return null;

  return (
    <div className="notification" role="status" aria-live="polite">
      {text}
    </div>
  );
};

export default Notification;
