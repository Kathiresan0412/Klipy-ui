"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Sparkles, Mic, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { videosApi, voicesApi, type Voice } from "@/lib/api"
import { useVideoPolling } from "@/hooks/use-video-polling"
import { toast } from "sonner"

export default function CreateVideoPage() {
  const router = useRouter()
  const [script, setScript] = useState("")
  const [voiceId, setVoiceId] = useState<string>("")
  const [voices, setVoices] = useState<Voice[]>([])
  const [isLoadingVoices, setIsLoadingVoices] = useState(true)
  const [isGenerating, setIsGenerating] = useState(false)
  const [createdVideoId, setCreatedVideoId] = useState<string | null>(null)

  const { video, isPolling } = useVideoPolling(createdVideoId, !!createdVideoId)

  useEffect(() => {
    const fetchVoices = async () => {
      try {
        const { data } = await voicesApi.list()
        setVoices(data)
        if (data.length > 0 && !voiceId) setVoiceId(data[0].id)
      } catch {
        // Mock voices for demo when API unavailable
        setVoices([
          { id: "1", name: "Lady Holiday", accent: "American" },
          { id: "2", name: "Ms. Labebe", accent: "British" },
          { id: "3", name: "Happy Dino", accent: "Friendly" },
        ])
        setVoiceId("1")
      } finally {
        setIsLoadingVoices(false)
      }
    }
    fetchVoices()
  }, [voiceId])

  // Redirect when video completes
  useEffect(() => {
    if (video?.status === "completed") {
      toast.success("Video ready!")
      router.push(`/videos/${video.id}`)
    } else if (video?.status === "failed") {
      toast.error("Video generation failed")
      setIsGenerating(false)
      setCreatedVideoId(null)
    }
  }, [video, router])

  const handleGenerate = async () => {
    if (!script.trim()) {
      toast.error("Please enter a script")
      return
    }
    setIsGenerating(true)
    setCreatedVideoId(null)
    try {
      const { data } = await videosApi.create({
        script: script.trim(),
        voiceId: voiceId || voices[0]?.id || "1",
      })
      setCreatedVideoId(data.id)
      toast.success("Video generation started")
    } catch (err) {
      toast.error("Failed to start video generation")
      setIsGenerating(false)
    }
  }

  const isGeneratingOrPolling = isGenerating || isPolling

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-2xl font-bold">Create Video</h1>
      <p className="mt-1 text-muted-foreground">
        Enter your script and choose a voice to generate your AI video
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Left: Script & Voice */}
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                Script
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Enter your script or create one with AI
              </p>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Ever notice how a small act of kindness can change someone's entire day? Tell your story here..."
                value={script}
                onChange={(e) => setScript(e.target.value)}
                className="min-h-[200px] resize-none"
                disabled={isGeneratingOrPolling}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mic className="h-5 w-5" />
                Voice
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Select the voice for your narration
              </p>
            </CardHeader>
            <CardContent>
              {isLoadingVoices ? (
                <Skeleton className="h-9 w-full" />
              ) : (
                <Select
                  value={voiceId}
                  onValueChange={setVoiceId}
                  disabled={isGeneratingOrPolling}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select voice" />
                  </SelectTrigger>
                  <SelectContent>
                    {voices.map((v) => (
                      <SelectItem key={v.id} value={v.id}>
                        {v.name}
                        {v.accent && ` (${v.accent})`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right: Preview & Generate */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="h-5 w-5" />
                Scene Preview
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Preview will appear once generated
              </p>
            </CardHeader>
            <CardContent>
              <div className="aspect-[9/16] rounded-lg bg-muted flex items-center justify-center">
                {isGeneratingOrPolling ? (
                  <div className="space-y-4 text-center">
                    <div className="mx-auto h-12 w-12 animate-pulse rounded-full bg-primary/20" />
                    <p className="text-sm text-muted-foreground">
                      Generating your video...
                    </p>
                    <Progress value={isPolling ? 66 : 33} className="w-full" />
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Click Generate to create
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          <Button
            size="lg"
            className="w-full gap-2"
            onClick={handleGenerate}
            disabled={isGeneratingOrPolling}
          >
            {isGeneratingOrPolling ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5" />
                Generate Video
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
