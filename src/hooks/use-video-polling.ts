/**
 * Hook for polling video status during async generation
 * Polls until status is completed or failed
 */

import { useState, useEffect, useCallback } from "react"
import { videosApi, type Video } from "@/lib/api"

const POLL_INTERVAL_MS = 3000

export function useVideoPolling(videoId: string | null, enabled: boolean) {
  const [video, setVideo] = useState<Video | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isPolling, setIsPolling] = useState(false)

  const fetchVideo = useCallback(async () => {
    if (!videoId) return null
    try {
      const { data } = await videosApi.get(videoId)
      return data
    } catch (err) {
      setError("Failed to fetch video status")
      return null
    }
  }, [videoId])

  useEffect(() => {
    if (!videoId || !enabled) return

    let intervalId: ReturnType<typeof setInterval>

    const poll = async () => {
      setIsPolling(true)
      const data = await fetchVideo()
      if (data) {
        setVideo(data)
        if (data.status === "completed" || data.status === "failed") {
          clearInterval(intervalId)
          setIsPolling(false)
        }
      }
    }

    // Initial fetch
    poll()

    // Poll until completed/failed
    intervalId = setInterval(poll, POLL_INTERVAL_MS)

    return () => clearInterval(intervalId)
  }, [videoId, enabled, fetchVideo])

  return { video, error, isPolling }
}
