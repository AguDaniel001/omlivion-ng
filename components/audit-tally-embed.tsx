export default function AuditTallyEmbed({ src }: { src: string }) {
  return (
    <iframe
      data-tally-src={src}
      loading="lazy"
      width="100%"
      height={4075}
      frameBorder={0}
      marginHeight={0}
      marginWidth={0}
      title="Get a Free Online Presence Audit"
      className="block w-full border-0 bg-transparent"
    />
  );
}
