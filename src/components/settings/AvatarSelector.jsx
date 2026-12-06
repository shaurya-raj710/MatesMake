import { useRef } from 'react'
import { avatarCollection } from '../../data/settingsData'

// Renders any of the 10 illustrated student avatars from settingsData
export function IllustratedAvatar({ avatar, size = 'md' }) {
  const preset = avatar || avatarCollection[0]
  const sizeClass =
    size === 'sm'
      ? 'h-9 w-9 rounded-xl'
      : size === 'xl'
        ? 'h-28 w-28 rounded-2xl sm:h-32 sm:w-32'
        : size === 'lg'
          ? 'h-20 w-20 rounded-2xl'
          : 'h-16 w-16 rounded-2xl'

  return (
    <div
      aria-hidden="true"
      className={`shrink-0 overflow-hidden border border-[#E5E7EB] ${sizeClass}`}
      style={{ backgroundColor: preset.bg }}
    >
      <svg viewBox="0 0 80 80" fill="none" className="h-full w-full">
        <circle cx="40" cy="43" r="27" fill="#FFFFFF" fillOpacity="0.6" />

        {/* Back hair styles */}
        {preset.hairStyle === 'wavy' && (
          <path
            d="M21 40C21 25 29 17 40 17C51 17 59 25 59 40L61 59C55 62 25 62 19 59L21 40Z"
            fill={preset.hair}
          />
        )}
        {preset.hairStyle === 'bob' && (
          <path
            d="M22 37C22 24 30 18 40 18C50 18 58 24 58 37L59 50C53 53 27 53 21 50L22 37Z"
            fill={preset.hair}
          />
        )}
        {preset.hairStyle === 'bun' && (
          <>
            <circle cx="40" cy="16" r="8" fill={preset.hair} />
            <path
              d="M23 36C23 24 30 18 40 18C50 18 57 24 57 36L58 49C52 52 28 52 22 49L23 36Z"
              fill={preset.hair}
            />
          </>
        )}
        {preset.hairStyle === 'puffs' && (
          <>
            <circle cx="22" cy="24" r="8.5" fill={preset.hair} />
            <circle cx="58" cy="24" r="8.5" fill={preset.hair} />
          </>
        )}

        {/* Headphones band behind head */}
        {preset.accessory === 'headphones' && (
          <path
            d="M21 38C21 23 29 14 40 14C51 14 59 23 59 38"
            stroke="#18181B"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        )}

        {/* Shirt & collar */}
        <path
          d="M15 80C17 64 27 57.5 40 57.5C53 57.5 63 64 65 80H15Z"
          fill={preset.shirt}
        />
        <path
          d="M32 58.5C34.5 63.5 45.5 63.5 48 58.5"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Neck & ears */}
        <rect x="35" y="48" width="10" height="12" rx="5" fill={preset.skin} />
        <circle cx="26" cy="39" r="3.4" fill={preset.skin} />
        <circle cx="54" cy="39" r="3.4" fill={preset.skin} />

        {/* Face */}
        <rect x="26.5" y="24" width="27" height="29" rx="13.5" fill={preset.skin} />

        {/* Front hair */}
        {(preset.hairStyle === 'textured' || preset.hairStyle === 'curly') && (
          <path
            d="M25.5 34C25.5 23.5 31.5 17 40 17C48.5 17 54.5 23.5 54.5 34C52 29 47.5 27 42.5 28C38 29 35 26 30.5 28.5C28 29.8 26.8 31.5 25.5 34Z"
            fill={preset.hair}
          />
        )}
        {(preset.hairStyle === 'parted' || preset.hairStyle === 'short') && (
          <path
            d="M26 34C26 23.5 32 17.5 40.5 17.5C49 17.5 54 23.5 54 33C50.5 27.5 44.5 26 38.5 27.5C33 28.8 29 31 26 34Z"
            fill={preset.hair}
          />
        )}
        {(preset.hairStyle === 'wavy' ||
          preset.hairStyle === 'bob' ||
          preset.hairStyle === 'bun' ||
          preset.hairStyle === 'puffs') && (
          <path
            d="M26.5 34C27.5 24 33 19.5 40 19.5C47 19.5 52.5 24 53.5 34C49.5 29.5 45.5 27 40 27C34.5 27 30.5 29.5 26.5 34Z"
            fill={preset.hair}
          />
        )}

        {/* Accessories */}
        {preset.accessory === 'headband' && (
          <path
            d="M26.5 28C32 23.5 48 23.5 53.5 28"
            stroke="#FACC15"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        )}
        {preset.accessory === 'beanie' && (
          <>
            <path
              d="M25 30C25 19 31.5 14 40 14C48.5 14 55 19 55 30H25Z"
              fill="#FACC15"
            />
            <rect x="24" y="27.5" width="32" height="5" rx="2.5" fill="#18181B" />
          </>
        )}
        {preset.accessory === 'cap' && (
          <>
            <path
              d="M25.5 28C26 19 32 15 40 15C48 15 54 19 54.5 28H25.5Z"
              fill="#18181B"
            />
            <path d="M25 27.5H61" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
          </>
        )}
        {preset.accessory === 'headphones' && (
          <>
            <rect x="19" y="33" width="5.5" height="12" rx="2.75" fill="#FACC15" />
            <rect x="55.5" y="33" width="5.5" height="12" rx="2.75" fill="#FACC15" />
          </>
        )}

        {/* Eyes & smile */}
        <circle cx="34.5" cy="38.5" r="1.7" fill="#0F1115" />
        <circle cx="45.5" cy="38.5" r="1.7" fill="#0F1115" />
        {preset.accessory === 'glasses' && (
          <g stroke="#0F1115" strokeWidth="1.4">
            <rect x="30.2" y="35.3" width="8.5" height="6.5" rx="2.2" />
            <rect x="41.3" y="35.3" width="8.5" height="6.5" rx="2.2" />
            <path d="M38.7 38.2H41.3" />
          </g>
        )}
        <path
          d="M36.5 44.8C38 46.6 42 46.6 43.5 44.8"
          stroke="#0F1115"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

export default function AvatarSelector({
  selectedAvatarId,
  profilePicture,
  onSelectAvatar,
  onUploadPicture,
  onRemovePicture,
}) {
  const fileInputRef = useRef(null)
  const activeAvatar =
    avatarCollection.find((item) => item.id === selectedAvatarId) ||
    avatarCollection[0]

  function handleFileChange(event) {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadPicture(reader.result)
      }
    }
    reader.readAsDataURL(file)
    // Reset input value so selecting the same file again still triggers onChange
    event.target.value = ''
  }

  return (
    <div className="space-y-8">
      {/* Option 1: Profile picture upload & preview */}
      <div className="mm-settings-muted rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-5">
        <h3 className="mm-settings-text text-sm font-bold text-[#0F1115]">
          Profile Picture
        </h3>
        <p className="mm-settings-subtext mt-0.5 text-xs font-medium text-[#4B5563]">
          Upload a local image to preview it as your profile photo, or remove it to use an illustrated avatar.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          {profilePicture ? (
            <img
              src={profilePicture}
              alt="Selected profile preview"
              className="h-20 w-20 rounded-2xl border border-[#E5E7EB] object-cover"
            />
          ) : (
            <IllustratedAvatar avatar={activeAvatar} size="lg" />
          )}

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
                aria-label="Upload profile picture"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="cursor-pointer rounded-xl bg-[#0F1115] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#27272A]"
              >
                Change Picture
              </button>

              {profilePicture && (
                <button
                  type="button"
                  onClick={onRemovePicture}
                  className="mm-settings-card cursor-pointer rounded-xl border border-[#D1D5DB] bg-white px-4 py-2 text-xs font-bold text-[#0F1115] transition-colors hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                >
                  Remove Picture
                </button>
              )}
            </div>
            <p className="mm-settings-subtext text-xs font-medium text-[#6B7280]">
              {profilePicture
                ? 'Using uploaded local preview image.'
                : `Using illustrated avatar: ${activeAvatar.label}`}
            </p>
          </div>
        </div>
      </div>

      {/* Option 2: 10 illustrated student avatars */}
      <div>
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="mm-settings-text text-sm font-bold text-[#0F1115]">
              Avatar Collection
            </h3>
            <p className="mm-settings-subtext mt-0.5 text-xs font-medium text-[#4B5563]">
              Choose from 10 student-inspired illustrated avatars. Selecting an avatar switches back from a custom photo.
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {avatarCollection.map((avatar) => {
            const isSelected = !profilePicture && selectedAvatarId === avatar.id
            return (
              <button
                key={avatar.id}
                type="button"
                onClick={() => onSelectAvatar(avatar.id)}
                aria-pressed={isSelected}
                className={`group relative flex cursor-pointer flex-col items-center gap-2 rounded-2xl border p-3 transition-all duration-150 hover:-translate-y-0.5 ${
                  isSelected
                    ? 'border-[#0F1115] bg-[var(--mm-accent-soft)] ring-2 ring-[var(--mm-accent)]'
                    : 'mm-settings-card border-[#E5E7EB] bg-white hover:border-[#9CA3AF]'
                }`}
              >
                <IllustratedAvatar avatar={avatar} size="md" />
                <span className={`text-xs font-bold ${isSelected ? 'text-[#0F1115]' : 'mm-settings-text text-[#0F1115]'}`}>
                  {avatar.label}
                </span>

                {isSelected && (
                  <span className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#0F1115] text-[10px] font-bold text-[#FACC15]">
                    ✓
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
