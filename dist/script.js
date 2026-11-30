const LikeCounter = {
    likes: Number(localStorage.getItem("likes")) || 0,
    increment() {
        this.likes = this.likes + 1;
        localStorage.setItem("likes", this.likes.toString());
        this.render();
    },
    render() {
        if (likeCount)
            likeCount.textContent = `${this.likes} likes`;
    }
};
const learningGoals = ["HTML", "CSS", "JavaScript"];
learningGoals.forEach(function (goal) {
    const item = document.createElement("li");
    item.textContent = goal;
    goalsList?.appendChild(item);
});
const response = await fetch("https://catfact.ninja/fact");
const data = (await response.json());
if (factDisplay)
    factDisplay.textContent = data.fact;
data.length;
function saveToLocalStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}
function loadFromStorage(key) {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
}
export {};
