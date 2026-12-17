interface MediaTrackConstraintSet {
  torch?: boolean | ConstraintBoolean
}

interface MediaTrackCapabilities {
  torch?: boolean[]
}

interface MediaStreamTrack {
  applyConstraints(constraints: MediaTrackConstraints): Promise<void>
  getCapabilities(): MediaTrackCapabilities
  getConstraints(): MediaTrackConstraints
  getSettings(): MediaTrackSettings
}
