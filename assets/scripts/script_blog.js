

let blogName = "Zloba's Blog";
let authorName = "Zloba";
let authorLink = "";


let AllpostsArray = [


 

  { file: "posts/2026-12-24-being-being-being.html", type: "post" },
  { file: "posts/2026-12-11-YouTube-and-a-bit-of-my-story.html", type: "post" },
  { file: "posts/2026-12-06-Fatigue-and-a-few-ideas.html", type: "post" },
  { file: "posts/2026-11-29-Break-for-games.html", type: "post" },
  { file: "posts/2026-11-19-Sudden-Appearance.html", type: "post" },
  { file: "posts/2026-11-09-Happy-birthday.html", type: "post" },
  { file: "posts/2026-10-16-something.html", type: "post" },
  { file: "posts/2026-10-10-autumn.html", type: "post" },
  { file: "posts/2026-10-03-valheim.html", type: "post" },
  { file: "posts/2026-10-01-lassitude.html", type: "post" },
  { file: "posts/2026-09-23-Towers.html", type: "post" },



  { file: "posts/2026-12-21-Dream-4.html", type: "dream" },
  { file: "posts/2026-12-10-Dream-3.html", type: "dream" },
  { file: "posts/9999-99-99-Dream-2.html", type: "dream" },
  { file: "posts/2026-10-26-Dream.html", type: "dream" },
  { file: "posts/2026-09-25-liminal-dream.html", type: "dream" },
]



let url = window.location.pathname;
const postDateFormat = /\d{4}\-\d{2}\-\d{2}\-/;

let relativePath = ".";
if (url.includes("posts/")) {
  relativePath = "..";
}

function formatPostLink(post) {
  const match = post.file.match(/^posts\/(\d{4}-\d{2}-\d{2})-(.+)\.html$/);

  const date = match ? match[1] : "";

  let title = post.title;
  if (!title) {
    title = match ? match[2] : post.file;
    title = title.replace(/-/g, " ");
  }

  const label = date ? `${date} » ${title}` : title;
  return `<li class="sound-link"><a href="${relativePath}/${post.file}">${label}</a></li>`;
}

function renderPostsList(posts, containerId, heading) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const items = posts.map(post => formatPostLink(post)).join("");

  container.innerHTML = `<h2>${heading}</h2><ul>${items}</ul>`;
}

renderPostsList(
  AllpostsArray.filter(post => post.type === "post"),
  "recentpostlistdiv",
  "Recent Posts:"
);

renderPostsList(
  AllpostsArray.filter(post => post.type === "dream"),
  "dreaslist",
  "Dreams:"
);



const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];


function formatPostDate(file){
  const match = file.match(/^posts\/(\d{4})-(\d{2})-(\d{2})-/);
  
  var day = match[3];
  var months = Number(match[2]);
  var year = match[1];

  return `${day} ${MONTHS[months -1]} ${year}`
}

function formatPostTitle(file){
  const match = file.match(/^posts\/(\d{4}-\d{2}-\d{2})-(.+)\.html$/);
  
  var title = match[2].replace(/-/g, " ");
  return `${title}`
}

function currentPost(){
  const path = decodeURIComponent(window.location.pathname);
  const index = path.indexOf("posts/");

  if (index === -1) return null;
  
  const filename = path.slice(index);
  console.log(AllpostsArray.find(post => post.file === filename) || null)
  return AllpostsArray.find(post => post.file === filename) || null;
}


function formatPostData(){
  var post = currentPost();
  var postdate = formatPostDate(post.file)
  var postitle = formatPostTitle(post.file)


  const date = document.querySelector("#postDate")
  date.textContent = postdate

  const title = document.querySelector("#postTitleH1")
  title.textContent = postitle
  console.log(postitle)
}

document.addEventListener('DOMContentLoaded', formatPostData);


// метки 

   var elements = document.querySelectorAll('em')
    let txt

    elements.forEach(el => {
      txt = el.textContent.split('');
      el.textContent = ''

      for (var i = 0; i < txt.length; i++) {

        console.log(txt[i])
        if (txt[i] == ' ') {
          var space = document.createTextNode(' ')
          el.appendChild(space)
        } else {
          var span = document.createElement('span')
          span.textContent = txt[i];
          span.style.animationDelay = `${Math.random() * 0.50}s`;
          el.appendChild(span)
        }

      }
    });