const colorSchemes = {
  amber: 'from-[#d8a780] via-[#b97352] to-[#754332]',
  cream: 'from-[#f6e9d6] via-[#d9b28d] to-[#9c573b]',
  sage: 'from-[#cad2bc] via-[#8d9b77] to-[#536047]',
  sky: 'from-[#c8dce0] via-[#84a6ad] to-[#3f6470]',
  sunset: 'from-[#f0cfaa] via-[#d68b68] to-[#8a4a38]',
}

function ImagePlaceholder({
  className = '',
  label,
  scheme = 'cream',
}) {
  return (
    <div
      aria-label={label}
      className={`relative overflow-hidden bg-gradient-to-br ${colorSchemes[scheme]} ${className}`}
      role="img"
    >
      <img alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover opacity-35" src={communityPhoto} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(255,255,255,0.42),transparent_30%),radial-gradient(circle_at_20%_90%,rgba(61,40,31,0.26),transparent_38%)]" />
      <div className="absolute -right-8 -bottom-10 size-44 rounded-full border-[18px] border-white/20" />
      <div className="absolute top-6 left-6 rounded-full border border-white/35 bg-white/15 px-3 py-1 text-xs font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm">
        {label}
      </div>
    </div>
  )
}

export default ImagePlaceholder
import communityPhoto from '../../assets/images/placeholders/community-photo.svg'
