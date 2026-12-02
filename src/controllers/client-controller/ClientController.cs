 
using Microsoft.AspNetCore.Mvc;
using types.common;
using System.Diagnostics;
using System.Text.Json.Serialization;
using System.Text.Json;
using types.requests.media;

namespace controllers
{
    

    [ApiController]
    [Route("[controller]/[action]")]
    public class ClientController : ControllerBase
    {   
        private readonly ILogger<ClientController> _logger;

        private readonly MediaService _mediaService;

        private readonly HttpService _httpService;

        public ClientController(MediaService mediaController, HttpService httpController, ILogger<ClientController> logger) {
            this._mediaService = mediaController;
            this._httpService = httpController;
            this._logger = logger;
        }

        [HttpPost]
        public async Task<IActionResult> DownloadMedia([FromBody] DownloadMediaRequest request)
        {
            MediaMetaData response = await this._mediaService.DownloadMediaBySourceURL(request.Url);

            if (response != null)
            {
                return Ok(new {message = $"Audio downloaded at {response!.filePath}", mediapath = response.filePath, id = response.Id, title = response.Title});
            } else {
                 return BadRequest(new {message = "Error downloading media"});
            }    
                
        }

        [HttpPost]
        public async Task<IActionResult> TestSrcUrl([FromBody] DownloadMediaRequest request)
        {
            string url = await this._mediaService.RetrieveMediaAudioSourceUrl(request.Url);

            return Ok(new { message = url});
        }

        [HttpPost]
        public async Task PlaybackSong([FromBody] PlaybackMediaRequest request ) {
            // TODO: Cache results
            
            Process tempProcess = new Process
            {
                StartInfo = new ProcessStartInfo
                {
                    FileName = Path.Combine(Directory.GetCurrentDirectory(), "yt-dlp.exe"),
                    RedirectStandardOutput = true,
                    RedirectStandardError = true,
                    UseShellExecute = false
                }
            };

            tempProcess.StartInfo.ArgumentList.Add("-f");
            tempProcess.StartInfo.ArgumentList.Add("bestaudio");
            tempProcess.StartInfo.ArgumentList.Add("-o");
            tempProcess.StartInfo.ArgumentList.Add("-");
            tempProcess.StartInfo.ArgumentList.Add(request.Url);

            tempProcess.Start();

            var buffer = new Byte[64 * 1024];
            int bytesRead;

            while((bytesRead = await tempProcess.StandardOutput.BaseStream.ReadAsync(buffer, HttpContext.RequestAborted)) > 0)
            {
                await Response.Body.WriteAsync(buffer.AsMemory(0, bytesRead), HttpContext.RequestAborted);

                await Response.Body.FlushAsync(HttpContext.RequestAborted);
            }
        }

        [HttpPost]
        public async Task<IActionResult> SearchSong([FromBody] SearchMediaRequest request)
        {
            string output = await this._mediaService.RetrieveMediaSearch(request.SongName);

            List<MediaMetaData> results = output.Split("\n", StringSplitOptions.RemoveEmptyEntries)
            .Select(line => JsonSerializer.Deserialize<MediaMetaData>(line)).ToList();
         
            return Ok(new {results});
        }

    }
}