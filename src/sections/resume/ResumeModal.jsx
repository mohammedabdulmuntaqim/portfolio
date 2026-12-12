import { Download, ExternalLink, FileText, Mail } from 'lucide-react'
import { profile } from '../../data/profile'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'

// Shows the resume PDF in a popup. Until profile.resume is set, it shows an honest "coming soon" message.
export default function ResumeModal({ open, onClose }) {
  const resume = profile.resume

  const footer = (
    <div className="flex flex-wrap items-center justify-end gap-3">
      <Button variant="ghost" onClick={onClose} className="px-4 py-2.5">
        Close
      </Button>
      {resume && (
        <>
          <Button href={resume} target="_blank" rel="noreferrer" variant="outline" className="px-4 py-2.5">
            <ExternalLink size={16} /> Open in new tab
          </Button>
          <Button href={resume} download={profile.resumeFileName} className="px-4 py-2.5">
            <Download size={16} /> Download
          </Button>
        </>
      )}
    </div>
  )

  return (
    <Modal open={open} onClose={onClose} title={`Resume – ${profile.name}`} footer={footer}>
      {resume ? (
        <iframe
          src={`${resume}#view=FitH`}
          title={`Resume of ${profile.name}`}
          className="block h-[70vh] w-full bg-offwhite"
        />
      ) : (
        <div className="flex flex-col items-center px-6 py-14 text-center sm:py-16">
          <span className="grid size-14 place-items-center rounded-2xl bg-accent/10 text-highlight">
            <FileText size={26} aria-hidden="true" />
          </span>
          <p className="mt-5 text-lg font-semibold text-fg">Resume coming soon.</p>
          <p className="mt-1.5 text-muted">Email me and I’ll send it right away.</p>
          <Button href={`mailto:${profile.email}?subject=${encodeURIComponent('Resume request')}`} variant="outline" className="mt-6">
            <Mail size={16} /> {profile.email}
          </Button>
        </div>
      )}
    </Modal>
  )
}
