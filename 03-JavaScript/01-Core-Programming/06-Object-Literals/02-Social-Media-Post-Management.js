let post = {
    username: "ritamxyz",
    content: "Exited to announce that I have been selected as Unstop Campus Champion at Dr. Sudhir Chandra Sur Institute of Technology and Sports Complex",
    likes: 67,
    repost: 2,
    tags: ["#UnStop", "#CampusChampion", "#Ambassador"]
}
post.likes = 99;
post["comments"] = 8;
delete post.repost;
console.log(post);
alert(`Announcement Post\n\nBy: ${post.username}\nAbout: ${post.content}\nLikes: ${post.likes}\nPeople Commented: ${post.comments}\nTags: [ ${post.tags[0]} ], [ ${post.tags[1]} ], [ ${post.tags[2]} ]`)