const BBB_PROFILE_URL = 'https://www.bbb.org/us/ia/mason-city/profile/advertising/new-tech-advertising-0664-32160394/#sealclick';
const BBB_SEAL_IMAGE = 'https://seal-iowa.bbb.org/seals/blue-seal-293-61-whitetxt-bbb-32160394.png';

// Seal image and link supplied by BBB. Keep both URLs exactly as issued.
export default function BBBSeal({ className = '' }) {
  return (
    <a
      href={BBB_PROFILE_URL}
      target="_blank"
      rel="nofollow noopener"
      className={`inline-block ${className}`}
    >
      <img
        src={BBB_SEAL_IMAGE}
        width="293"
        height="61"
        className="max-w-full h-auto"
        loading="lazy"
        style={{ border: 0 }}
        alt="New Tech Advertising BBB Business Review"
      />
    </a>
  );
}
