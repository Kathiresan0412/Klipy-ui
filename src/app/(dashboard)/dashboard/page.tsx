"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Plus, Video as VideoIcon, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { videosApi, type Video } from "@/lib/api"
import { toast } from "sonner"

export default function DashboardPage() {
  const [videos, setVideos] = useState<Video[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const { data } = await videosApi.list()
        setVideos(data)
      } catch (err) {
        toast.error("Failed to load videos")
        setVideos([])
      } finally {
        setIsLoading(false)
      }
    }
    fetchVideos()
  }, [])

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Your Videos</h1>
          <p className="text-muted-foreground">
            Manage and track your AI-generated videos
          </p>
        </div>
        <Button asChild className="gap-2">
          <Link href="/create">
            <Plus className="h-4 w-4" />
            Create new video
          </Link>
        </Button>
      </div>

      <div className="mt-8">
        {isLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="aspect-video w-full rounded-lg" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : videos.length === 0 ? (
          <Card className="flex flex-col items-center justify-center py-16">
            <VideoIcon className="h-12 w-12 text-muted-foreground" />
            <CardTitle className="mt-4">No videos yet</CardTitle>
            <CardContent className="mt-2 text-center text-muted-foreground">
              Create your first AI video to get started
            </CardContent>
            <Button asChild className="mt-4">
              <Link href="/create">Create video</Link>
            </Button>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <Link key={video.id} href={`/videos/${video.id}`}>
                <Card className="overflow-hidden transition-colors hover:border-primary/50">
                  <div className="aspect-video bg-muted">
                    {video.thumbnailUrl ? (
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <VideoIcon className="h-12 w-12 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <CardHeader className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="line-clamp-1 text-base">
                        {video.title}
                      </CardTitle>
                      <StatusBadge status={video.status} />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {new Date(video.createdAt).toLocaleDateString()}
                    </p>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: Video["status"] }) {
  const variants: Record<Video["status"], "secondary" | "warning" | "success" | "destructive"> = {
    pending: "secondary",
    processing: "warning",
    completed: "success",
    failed: "destructive",
  }
  return (
    <Badge variant={variants[status]} className="shrink-0">
      {status === "processing" && (
        <Loader2 className="mr-1 h-3 w-3 animate-spin" />
      )}
      {status}
    </Badge>
  )
}
