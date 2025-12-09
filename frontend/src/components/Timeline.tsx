interface Props {
  start?: string | null;
  end?: string | null;
}

const Timeline = ({ start, end }: Props) => {
  if (!start && !end) return <div className="text-xs text-gray-500">No timeline</div>;
  return (
    <div className="text-xs text-gray-600 dark:text-gray-400">
      {start && <span>Start: {new Date(start).toLocaleDateString()}</span>}
      {start && end && <span className="mx-2">→</span>}
      {end && <span>End: {new Date(end).toLocaleDateString()}</span>}
    </div>
  );
};

export default Timeline;
