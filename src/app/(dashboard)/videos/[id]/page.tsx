"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Download, RefreshCw, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { videosApi, type Video } from "@/lib/api"
import { toast } from "sonner"

export default function VideoDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string

  const [video, setVideo] = useState<Video | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showRegenerate, setShowRegenerate] = useState(false)
  const [isRegenerating, setIsRegenerating] = useState(false)

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const { data } = await videosApi.get(id)
        setVideo(data)
      } catch {
        toast.error("Video not found")
        router.push("/dashboard")
      } finally {
        setIsLoading(false)
      }
    }
    fetchVideo()
  }, [id, router])

  const handleDownload = () => {
    if (video?.videoUrl) {
      window.open(video.videoUrl, "_blank")
      toast.success("Download started")
    } else {
      toast.error("Video not ready for download")
    }
  }

  const handleRegenerate = () => {
    setShowRegenerate(false)
    setIsRegenerating(true)
    router.push("/create")
    toast.info("Start a new video from the Create page")
    setIsRegenerating(false)
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-6 lg:grid-cols-3">
          <Skeleton className="aspect-video lg:col-span-2" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>
      </div>
    )
  }

  if (!video) return null

  const isProcessing = video.status === "pending" || video.status === "processing"

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{video.title}</h1>
            <div className="mt-1 flex items-center gap-2">
              <Badge
                variant={
                  video.status === "completed"
                    ? "success"
                    : video.status === "failed"
                    ? "destructive"
                    : "warning"
                }
              >
                {video.status}
              </Badge>
              {video.duration && (
                <span className="text-sm text-muted-foreground">
                  {Math.floor(video.duration / 60)}:{(video.duration % 60).toString().padStart(2, "0")}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setShowRegenerate(true)}
            disabled={isProcessing}
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Regenerate
          </Button>
          <Button
            onClick={handleDownload}
            disabled={video.status !== "completed"}
          >
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 overflow-hidden">
          <CardContent className="p-0">
            <div className="aspect-video bg-black">
              {video.status === "completed" && video.videoUrl ? (
                <video
                  src={video.videoUrl}
                  controls
                  className="h-full w-full"
                  poster={video.thumbnailUrl}
                />
              ) : isProcessing ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 text-white">
                  <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/30 border-t-white" />
                  <p>Processing your video...</p>
                  <Progress value={66} className="w-48" />
                </div>
              ) : (
                <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                  {video.status === "failed"
                    ? "Generation failed"
                    : "No preview available"}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>
                <span className="text-muted-foreground">Created:</span>{" "}
                {new Date(video.createdAt).toLocaleString()}
              </p>
              <p>
                <span className="text-muted-foreground">Updated:</span>{" "}
                {new Date(video.updatedAt).toLocaleString()}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={showRegenerate} onOpenChange={setShowRegenerate}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Regenerate video</DialogTitle>
            <DialogDescription>
              This will create a new video. You can edit your script and voice
              on the Create page.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRegenerate(false)}>
              Cancel
            </Button>
            <Button onClick={handleRegenerate} disabled={isRegenerating}>
              Go to Create
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
