export function KeyGroup({ keys }: {
    keys: string[];
}) { return <div className="keys">{keys.map((key, i) => key === "then" ? <span className="muted tiny" key={i}>then</span> : <kbd key={i}>{key}</kbd>)}</div>; }
