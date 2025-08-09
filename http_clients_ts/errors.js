try {
    printUserExperience(4);
    printUserExperience(10);
    printUserExperience(200);
}
catch (err) {
    if (err instanceof Error) {
        console.error(err.message);
    }
}
try {
    const leaderboard = await fetchLeaderBoard();
    console.log(leaderboard);
}
catch (err) {
    if (err instanceof Error) {
        console.error("an error occured", err.message);
    }
    console.error("unknown error, try again later.");
}
function printUserExperience(level) {
    if (level < 1 || level > 100) {
        throw new Error("Experience level must be between 1 and 100!");
    }
    console.log(`The user has ${level} years of experience!`);
}
async function fetchLeaderBoard() {
    const response = await fetch("https://jello.servers");
    return response.json();
}
export { printUserExperience, fetchLeaderBoard };
