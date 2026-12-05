/**
 * The avatar builder (phase 7): a big figure, the parts as chips, the
 * choices of the open part as small figures or colour swatches. Every tap
 * is saved; "Surprise me" draws a new figure.
 */
import { useState } from 'react'
import { ArrowLeft, Dices } from 'lucide-react'
import {
  AVATAR_CHOICES,
  AVATAR_FIELDS,
  avatarFromSeed,
  type AvatarSpec,
} from '@openmathesis/pack-themes-default'
import { Button, ChoiceGroup, IconButton } from '@openmathesis/ui'
import { Page, TopBar } from '../components/Page.tsx'
import type { Profile } from '../data/model.ts'
import { useApp } from '../data/StoreProvider.tsx'
import { useT } from '../i18n/I18nProvider.tsx'
import { goBack } from '../router.ts'
import { AvatarFigure, profileAvatar } from './AvatarFigure.tsx'
import styles from './Personal.module.css'

type Part = keyof AvatarSpec

/** Parts chosen by colour swatch; the others by small figures. */
const COLOR_PARTS: Partial<Record<Part, string>> = {
  skin: 'skin',
  hairColor: 'hair',
  accessoryColor: 'accent',
  shirtColor: 'shirt',
  background: 'background',
}

/** For a part, the figure that shows its choices best (glasses need eyes, a cap needs no hat). */
function previewSpec(spec: AvatarSpec, part: Part, value: number): AvatarSpec {
  return { ...spec, [part]: value }
}

export function AvatarScreen({ profile }: { profile: Profile }) {
  const t = useT()
  const updateProfile = useApp((s) => s.updateProfile)
  const [part, setPart] = useState<Part>('hair')
  const spec = profileAvatar(profile)

  const change = (next: AvatarSpec) => void updateProfile(profile.id, { avatar: next })
  const surprise = () =>
    change(avatarFromSeed(`${profile.id}:${crypto.getRandomValues(new Uint32Array(1))[0]}`))

  const count = AVATAR_CHOICES[part]
  const palette = COLOR_PARTS[part]
  const choices = Array.from({ length: count }, (_, n) => ({
    value: String(n),
    label: '',
    ariaLabel: t('avatar.option', { part: t(`avatar.part.${part}`), n: n + 1 }),
    ...(palette
      ? { swatch: `var(--avatar-${palette}-${n})` }
      : { icon: <AvatarFigure spec={previewSpec(spec, part, n)} size="lg" /> }),
  }))

  return (
    <Page width="narrow">
      <TopBar
        start={
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            variant="surface"
            onClick={() => goBack({ name: 'home' })}
          />
        }
      />
      <h1 className={styles.title}>{t('avatar.title')}</h1>
      <div className={styles.avatarStage}>
        <AvatarFigure spec={spec} size="xxl" />
        <Button variant="secondary" icon={<Dices aria-hidden="true" />} onClick={surprise}>
          {t('avatar.random')}
        </Button>
      </div>
      <ChoiceGroup
        label={t('avatar.parts')}
        hideLabel
        name="avatar-part"
        layout="row"
        value={part}
        onChange={setPart}
        choices={AVATAR_FIELDS.map((p) => ({ value: p, label: t(`avatar.part.${p}`) }))}
      />
      <div className={styles.avatarChoices} data-avatar-part={part}>
        <ChoiceGroup
          label={t(`avatar.part.${part}`)}
          name={`avatar-${part}`}
          layout={palette ? 'swatches' : 'tiles'}
          value={String(spec[part])}
          onChange={(v) => change({ ...spec, [part]: Number(v) })}
          choices={choices}
        />
      </div>
    </Page>
  )
}
