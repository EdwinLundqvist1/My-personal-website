const levelNames = ["Learning", "Familar","Confident"]

document.querySelectorAll(".skill").forEach(skill => 
{
    const level = Number(skill.dataset.level);
    const label = document.createElement("span");

    label.className = "skill-level";
    label.textContent = levelNames[level-1];

    const bar = document.createElement("div");
    bar.className = "skill-bar";
    bar.setAttribute("aria-hidden","true");

    for (let i = 1; i <= 3; i++)
    {
        const segment = document.createElement("span");
        segment.className = "skill-segment"
        if (i <= level)
        {
            segment.classList.add("filled")
        }
        bar.append(segment);
    }
    skill.append(label, bar)
});