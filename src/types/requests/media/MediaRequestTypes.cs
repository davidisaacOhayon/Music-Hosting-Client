

namespace types.requests.media
{

    public class MediaStream()
    {
        // File stream is for cached media (higher priority).
        public FileStream? fileStream {get; set;}

        // Stream is for currently downloaded media.
        public Stream? stream {get; set;}
    }

    public class MediaRequest()
    {
        public string? Id {get; set;}

        public string? Url {get; set;}
    }
    
}