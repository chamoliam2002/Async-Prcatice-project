
function getProfileData(username){
    return fetch(`https://api.github.com/users/${username}`).then(raw=>{
        if(!raw.ok) throw new Error("User not found.")
            return raw.json();
    })
}

function getRepos(username){
    return fetch(`https://api.github.com/users/${username}/repos?sort=updated`).then((raw)=>{
        if(!raw.ok) throw new Error("Failed to fetch repso")
            return raw.json();
    })
}

function getRepos(username){}

function decorateProfileData(details){
    console.log(details)
     let data=   ` <!-- Avatar with Skeleton -->
        <div class="shrink-0">
          <div class="h-36 w-36 rounded-full bg-slate-800 overflow-hidden">
            <img src="${details.avatar_url}" alt="User Avatar" class="h-full w-full object-cover" />
          </div>
        </div>

        <!-- User Info -->
        <div class="flex-1 w-full">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 class="text-2xl font-semibold">The Octocat</h2>
              <p class="text-slate-400">@octocat</p>
            </div>
            <span class="inline-block rounded-full bg-emerald-500/10 text-emerald-400 px-4 py-1 text-sm">
              GitHub User
            </span>
          </div>

          <p class="text-slate-400 mt-5 max-w-2xl">
            This is a dummy GitHub profile UI using real-looking data inspired by the GitHub API. Bio typically describes the user's work, interests, or contributions.
          </p>

          <!-- Stats -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
            <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 text-center">
              <p class="text-xl font-semibold">8</p>
              <p class="text-sm text-slate-400">Public Repos</p>
            </div>
            <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 text-center">
              <p class="text-xl font-semibold">10,200</p>
              <p class="text-sm text-slate-400">Followers</p>
            </div>
            <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 text-center">
              <p class="text-xl font-semibold">9</p>
              <p class="text-sm text-slate-400">Following</p>
            </div>
            <div class="bg-slate-950 border border-slate-800 rounded-xl p-4 text-center">
              <p class="text-xl font-semibold">2011</p>
              <p class="text-sm text-slate-400">Joined</p>
            </div>
          </div>

          <!-- Additional Info -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            <div class="bg-slate-950 border border-slate-800 rounded-xl p-4">
              <p class="text-sm text-slate-400">Location</p>
              <p class="font-medium">San Francisco, USA</p>
            </div>
            <div class="bg-slate-950 border border-slate-800 rounded-xl p-4">
              <p class="text-sm text-slate-400">Company</p>
              <p class="font-medium">GitHub</p>
            </div>
          </div>`
}

 let searchBtn= document.querySelector(".search")
 let usernameinp= document.querySelector(".usernameinp")
 
 searchBtn.addEventListener("click",function(){
  let username= usernameinp.value.trim()//shuruat or akhiri ki extra space hat jata h
  if(username.length>0){
            getProfileData(username).then((data)=>{
                decorateProfileData(data)
            });
  }
  else{
        alert();
  }
})



