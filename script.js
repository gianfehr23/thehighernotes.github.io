const items = [
    { name: "The Weeknd", value: 112569437, img: "https://i.scdn.co/image/ab6761610000e5eb9e528993a2820267b97f6aae" },
    { name: "Bruno Mars", value: 110858063, img: "https://i.scdn.co/image/ab6761610000e5ebc36dd9eb55fb0db4911f25dd" },
    { name: "Justin Bieber", value: 100676043, img: "https://i.scdn.co/image/ab6761610000e5ebaf20f7db5288bce9beede034" },
    { name: "Lady Gaga", value: 100450212, img: "https://i.scdn.co/image/ab6761610000e5ebaadc18cac8d48124357c38e6" },
    { name: "Coldplay", value: 93728726, img: "https://i.scdn.co/image/ab6761610000e5eb1ba8fc5f5c73e7e9313cc6eb" },
    { name: "Ed Sheeran", value: 93379158, img: "https://i.scdn.co/image/ab67616100005174d55c95ad400aed87da52daec" },
    { name: "Rihanna", value: 92573579, img: "https://i.scdn.co/image/ab6761610000e5ebcb565a8e684e3be458d329ac" },
    { name: "Billie Eilish", value: 88167039, img: "https://i.scdn.co/image/ab6761610000e5eb4a21b4760d2ecb7b0dcdc8da" },
    { name: "Taylor Swift", value: 87526056, img: "https://i.scdn.co/image/ab6761610000e5ebe672b5f553298dcdccb0e676" },
    { name: "Drake", value: 81461101, img: "https://i.scdn.co/image/ab6761610000e5eb4293385d324db8558179afd9" },
    { name: "Ariana Grande", value: 79492085, img: "https://i.scdn.co/image/ab6761610000e5eb6725802588d7dc1aba076ca5" },
    { name: "David Guetta", value: 78255585, img: "https://i.scdn.co/image/ab6761610000e5ebf150017ca69c8793503c2d4f" },
    { name: "Bad Bunny", value: 77567093, img: "https://i.scdn.co/image/ab6761610000e5eb81f47f44084e0a09b5f0fa13" },
    { name: "Kendrick Lamar", value: 73250011, img: "https://i.scdn.co/image/ab6761610000e5eb39ba6dcd4355c03de0b50918" },
    { name: "Sabrina Carpenter", value: 73527479, img: "https://i.scdn.co/image/ab6761610000e5eb78e45cfa4697ce3c437cb455" },
    { name: "Calvin Harris", value: 69507723, img: "https://i.scdn.co/image/ab6761610000e5eb1e4bcd2bef1896648762dd6b" },
    { name: "Maroon 5", value: 68898562, img: "https://i.scdn.co/image/ab6761610000e5ebf8349dfb619a7f842242de77" },
    { name: "SZA", value: 68544226, img: "https://i.scdn.co/image/ab67616d00001e0270dbc9f47669d120ad874ec1" },
    { name: "Eminem", value: 67837159, img: "https://i.scdn.co/image/ab6761610000e5eba00b11c129b27a88fc72f36b" },
    { name: "Post Malone", value: 67195390, img: "https://i.scdn.co/image/ab6761610000e5ebe17c0aa1714a03d62b5ce4e0" },
    { name: "J Balvin", value: 65904678, img: "https://i.scdn.co/image/ab6761610000e5eb0405b03342c2e56751b9923d" },
    { name: "Shakira", value: 65530050, img: "https://i.scdn.co/image/ab6761610000e5eb2528c726e5ddb90a7197e527" },
    { name: "Travis Scott", value: 62480567, img: "https://i.scdn.co/image/ab6761610000e5eb19c2790744c792d05570bb71" },
    { name: "Dua Lipa", value: 62472596, img: "https://i.scdn.co/image/ab6761610000e5eb0c68f6c95232e716f0abee8d" },
    { name: "Katy Perry", value: 61790206, img: "https://i.scdn.co/image/ab6761610000e5eb2d216f2178652d27c653351a" },
    { name: "Sia", value: 59852354, img: "https://i.scdn.co/image/ab6761610000e5eb64db06dfda27bb045bc1c2f5" },
    { name: "Kanye West", value: 59690067, img: "https://i.scdn.co/image/ab6761610000e5eb6e835a500e791bf9c27a422a" },
    { name: "Doja Cat", value: 59172931, img: "https://i.scdn.co/image/ab67616d00001e023b017bad9fa5f880745c59cc" },
    { name: "Lana Del Rey", value: 59020256, img: "https://i.scdn.co/image/ab6761610000e5ebb99cacf8acd5378206767261" },
    { name: "Chris Brown", value: 58482048, img: "https://i.scdn.co/image/ab6761610000e5eba48397e590a1c70e2cda7728" },
    { name: "Pitbull", value: 57962978, img: "https://i.scdn.co/image/ab6761610000e5eb4051627b19277613e0e62a34" },
    { name: "Beyoncé", value: 56560057, img: "https://i.scdn.co/image/ab6761610000e5eb7eaa373538359164b843f7c0" },
    { name: "Tate McRae", value: 54243537, img: "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84bbcdc609bbd379628a298558" },
    { name: "Daddy Yankee", value: 53952264, img: "https://i.scdn.co/image/ab6761610000e5eb99a6ccc4aae5ae5404c9eb30" },
    { name: "Michael Jackson", value: 53262189, img: "https://i.scdn.co/image/ab6761610000e5eb997cc9a4aec335d46c9481fd" },
    { name: "Imagine Dragons", value: 53220978, img: "https://i.scdn.co/image/ab6761610000e5ebab47d8dae2b24f5afe7f9d38" },
    { name: "Arctic Monkeys", value: 52762786, img: "https://i.scdn.co/image/ab6761610000e5eb7da39dea0a72f581535fb11f" },
    { name: "Adele", value: 52423785, img: "https://i.scdn.co/image/ab6761610000e5eb68f6e5892075d7f22615bd17" },
    { name: "Marshmello", value: 52901875, img: "https://i.scdn.co/image/ab6761610000e5eb3b2498dc8a8c6eceed0a2db3" },
    { name: "Linkin Park", value: 51470029, img: "https://i.scdn.co/image/ab6761610000e5eb527d95dabbe8b8b527e8136f" },
    { name: "Miley Cyrus", value: 51398256, img: "https://i.scdn.co/image/ab6761610000e5ebf4cccd14ec026038d713e353" },
    { name: "Queen", value: 50262378, img: "https://i.scdn.co/image/af2b8e57f6d7b5d43a616bd1e27ba552cd8bfd42" },
    { name: "Shawn Mendes", value: 50121568, img: "https://i.scdn.co/image/ab6761610000e5eb58b4b9419486550f6fda0535" },
    { name: "SAINt JHN", value: 7727822, img: "https://i.scdn.co/image/ab676161000051745d18141fa518f77d006d6933" },
    { name: "JAY-Z", value: 34348431, img: "https://i.scdn.co/image/ab6761610000e5ebc75afcd5a9027f60eaebb5e4" },
    { name: "Jonas Brothers", value: 48934678, img: "https://i.scdn.co/image/ab676161000051749139f9139ae3eb6d4cbb1c17" },
    { name: "Harry Styles", value: 48602984, img: "https://i.scdn.co/image/ab6761610000e5ebf7db7c8ede90a019c54590bb" },
    { name: "Rammstein", value: 48526784, img: "https://i.scdn.co/image/ab6761610000e5eb32845b1556f9dbdfe8ee6575" },
    { name: "AC/DC", value: 48300387, img: "https://i.scdn.co/image/ab6761610000e5ebc4c77549095c86acb4e77b37" },
    { name: "Pink Floyd", value: 48184786, img: "https://i.scdn.co/image/ab6761610000517497885ce689d644c91dfba05c" },
    { name: "Guns N' Roses", value: 47815893, img: "https://i.scdn.co/image/ab6761610000e5eb50defaf9fc059a1efc541f4c" },
    { name: "Nirvana", value: 47605687, img: "https://i.scdn.co/image/84282c28d851a700132356381fcfbadc67ff498b" },
    { name: "Eagles", value: 47402573, img: "https://i.scdn.co/image/ab6761610000e5eb0767e116a2307495e37cd7fb" },
    { name: "The Rolling Stones", value: 47203896, img: "https://i.scdn.co/image/ab6761610000e5ebe4cea917b68726aadb4854b8" },
    { name: "Metallica", value: 47697241, img: "https://i.scdn.co/image/ab6761610000e5eb69ca98dd3083f1082d740e44" },
    { name: "The Beatles", value: 46889756, img: "https://i.scdn.co/image/ab6761610000e5ebe9348cc01ff5d55971b22433" },
    { name: "Bon Jovi", value: 46665861, img: "https://i.scdn.co/image/ab6761610000e5eb52aade0d2ea19706074da4b9" },
    { name: "Red Hot Chili Peppers", value: 46408672, img: "https://i.scdn.co/image/ab6761610000e5ebc33cc15260b767ddec982ce8" },
    { name: "Elton John", value: 46223674, img: "https://i.scdn.co/image/ab6761610000e5eb0dc33a1c53bb58a84b45d6a7" },
    { name: "The Chainsmokers", value: 46023576, img: "https://i.scdn.co/image/ab6761610000e5eb4567279fac84a0375c3d819b" },
    { name: "Daft Punk", value: 45891784, img: "https://i.scdn.co/image/ab67616100005174d3aa7cc0e419b6c459b08e8e" },
    { name: "Avicii", value: 45626782, img: "https://i.scdn.co/image/ab6761610000e5ebae07171f989fb39736674113" },
    { name: "Kygo", value: 45401863, img: "https://i.scdn.co/image/ab6761610000e5ebe5ea1aa1404629c12ad86658" },
    { name: "Alan Walker", value: 45289318, img: "https://i.scdn.co/image/ab6761610000e5eb572a8eae56feae217f618078" },
    { name: "Martin Garrix", value: 45003875, img: "https://i.scdn.co/image/ab6761610000e5ebf5b8ee60f1f4ee3453aba40b" },
    { name: "Tiësto", value: 44802689, img: "https://i.scdn.co/image/ab6761610000e5ebe84e08fb1dfa2bf9b5a61563" },
    { name: "DJ Snake", value: 44606582, img: "https://i.scdn.co/image/ab6761610000517410c8494cf8c253f47be93448" },
    { name: "Zedd", value: 44405786, img: "https://i.scdn.co/image/ab6761610000e5ebe28762aed82cde1178fb3873" },
    { name: "Disclosure", value: 44224894, img: "https://i.scdn.co/image/ab6761610000e5eb3faf416d3be99d63fec18baa" },
    { name: "Swedish House Mafia", value: 44093450, img: "https://i.scdn.co/image/ab67616d00001e028997747ca2022f8b311a770f" },
    { name: "Skrillex", value: 43801872, img: "https://i.scdn.co/image/ab6761610000e5ebe32002317387b6d659308a94" },
    { name: "Diplo", value: 43600861, img: "https://i.scdn.co/image/ab6761610000e5ebdf01727aa674ddefa777797a" },
    { name: "Major Lazer", value: 43403964, img: "https://i.scdn.co/image/ab67616100005174d18eac6f1e653551fd05a793" },
    { name: "Halsey", value: 43200267, img: "https://i.scdn.co/image/ab6761610000e5eb15136101a0f63f0b2800b9dc" },
    { name: "Cardi B", value: 43083491, img: "https://i.scdn.co/image/ab6761610000e5eba23286f24edd4a7dbdc6311d" },
    { name: "Nicki Minaj", value: 42802971, img: "https://i.scdn.co/image/ab6761610000e5eb07a50f0a9a8f11e5a1102cbd" },
    { name: "Lil Nas X", value: 42602983, img: "https://i.scdn.co/image/ab67616d00001e02c4f02424746f626740a108d2" },
    { name: "J Balvin", value: 65904678, img: "https://i.scdn.co/image/ab6761610000e5eb0405b03342c2e56751b9923d" },
    { name: "Justin Timberlake", value: 42204893, img: "https://i.scdn.co/image/ab676161000051747a5cfe2597665a3d160e805e" },
    { name: "Stormzy", value: 9270187, img: "https://i.scdn.co/image/ab6761610000e5eb674d29e07df021a35df3ddf1" },
    { name: "Kyla", value: 160433, img: "https://i.scdn.co/image/ab6761610000e5eb7af9765581856eae3a6a3f50" },
    { name: "Skepta", value: 10418547, img: "https://i.scdn.co/image/ab6761610000e5eb247e3bd61bd004869b5bffc3" },
    { name: "Mike Posner", value: 17017801, img: "https://i.scdn.co/image/ab6761610000e5eb85e71ac37632766429b0c2cb" },
    { name: "Jason Derulo", value: 32763766, img: "https://i.scdn.co/image/ab6761610000e5eb94cf6c87c82ddb0eade61eb0" },
    { name: "Sean Kingston", value: 19997687, img: "https://i.scdn.co/image/ab6761610000e5ebee205e5029a04bd0460e16e4" },
    { name: "Iyaz", value: 12703874, img: "https://i.scdn.co/image/e5611d678c61f484cdeb18eee0d3c2674729dd1a" },
    { name: "AJ Tracey", value: 6028564, img: "https://i.scdn.co/image/ab6761610000e5ebc985e94681164c167ba00cca" },
    { name: "Khalid", value: 47410917, img: "https://i.scdn.co/image/ab676161000051748f77c3eddc1869e9542b04bc" },
    { name: "Juice WRLD", value: 29453568, img: "https://i.scdn.co/image/ab6761610000e5eb23a60030944f7853c21565ef" },
    { name: "XXXTENTACION", value: 31732064, img: "https://i.scdn.co/image/ab6761610000e5ebf0c20db5ef6c6fbe5135d2e4" }
];

const winningGifs = [
    "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2pkNTAzMnk0dnk1ZzdmcXU4ZThjbGlkZmZuamIzcTZndXhrZmw0OSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Qw4X3FyDEfQrNgjl6M0/giphy.gif",
    "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExNDZrMXdyOGt3OWdtaXZ2djhvejl6ancwZWNlb2l4Ymt1Z3Bxd2hvdSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/11sBLVxNs7v6WA/giphy.gif",
    "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExaWcybGN3bmtwN3ZmbXJiOWUzc3dyYmVmM29odHVhYjNsOGF5NzA4NSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/tHIRLHtNwxpjIFqPdV/giphy.gif"
];

const losingGifs = [
    "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExdXk5Y2R5aTB5amdnYWpodzNnZ2FsenJwZWRtZ3psNmZtM3JxZDlhNCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/iJJ6E58EttmFqgLo96/giphy.gif",
    "https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExYWVoYW9vcjk4dmpzdzhhc2F5Y2dmbDk4YWc4M3lrbXBvdWh0emhnciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/J1XSaMzkdlqDl89NVf/giphy.gif",
    "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExdnNtYXdkNGU0NnNkeng1MGU3ZmFndmNpMzlkdGk2dWp0anVrdjRreiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/YLkZ9kwuKrBlt58AZh/giphy.gif"
];

// Elementos del DOM
const artist1Card = document.getElementById('artist1-card');
const artistName1 = document.getElementById('artist-name1');
const artistImg1 = document.getElementById('artist-img1');
const statValue1 = document.getElementById('stat-value1');

const artist2Card = document.getElementById('artist2-card');
const artistName2 = document.getElementById('artist-name2');
const artistImg2 = document.getElementById('artist-img2');
const artist2Question = document.getElementById('artist2-question');
const artist2Stats = document.getElementById('artist2-stats');
const statValue2 = document.getElementById('stat-value2');

const moreBtn = document.getElementById('more-btn');
const lessBtn = document.getElementById('less-btn');

const scoreText = document.getElementById('scoreText');
const highScoreText = document.getElementById('highScoreText');
let score = 0;
let highScore = localStorage.getItem('highScore') || 0;
highScoreText.textContent = `Highscore: ${highScore}`;

const endScreen = document.getElementById('end-screen');
const endScreenGif = document.getElementById('end-screen-gif');
const endScreenMessage = document.getElementById('end-screen-message');
const yourScoreText = document.getElementById('your-score-text');
const yourHighscoreText = document.getElementById('your-highscore-text');
const playAgainBtn = document.getElementById('play-again-btn');

const feedbackIcon = document.getElementById('feedback-icon');
const correctCheckmark = document.getElementById('correct-checkmark');
const incorrectCross = document.getElementById('incorrect-cross');

let currentArtists = [];
let isAnimating = false;

// Función para animar el contador
function animateCountUp(element, startValue, endValue, duration, callback) {
    if (isAnimating) return;
    isAnimating = true;

    const range = endValue - startValue;
    const stepTime = Math.abs(Math.floor(duration / range)) || 1;
    let current = startValue;

    const timer = setInterval(() => {
        const step = Math.ceil(range / (duration / stepTime));
        current += endValue > startValue ? step : -step;
        
        if ((endValue > startValue && current >= endValue) || (endValue < startValue && current <= endValue)) {
            current = endValue;
            clearInterval(timer);
            isAnimating = false;
            if (callback) callback();
        }

        element.textContent = current.toLocaleString('en-US');
    }, stepTime);
}

// Función para mostrar el feedback visual (tilde o cruz)
function showFeedback(isCorrect) {
    feedbackIcon.classList.remove('hidden');
    correctCheckmark.classList.remove('visible');
    incorrectCross.classList.remove('visible');

    if (isCorrect) {
        correctCheckmark.classList.add('visible');
    } else {
        incorrectCross.classList.add('visible');
    }

    feedbackIcon.classList.add('visible');

    setTimeout(() => {
        feedbackIcon.classList.remove('visible');
        feedbackIcon.classList.add('hidden');
    }, 1000);
}

function startGame() {
    endScreen.classList.add('hidden');
    score = 0;
    scoreText.textContent = `Score: ${score}`;
    currentArtists = [];
    generateCards();
}

function generateCards() {
    const randomItems = [...items].sort(() => 0.5 - Math.random());
    
    // Si es la primera ronda, selecciona dos artistas únicos
    if (currentArtists.length === 0) {
        currentArtists = [randomItems[0], randomItems[1]];
    } else {
        // En rondas siguientes, la segunda tarjeta se convierte en la primera
        const newArtist = randomItems[0];
        // Asegurarse de que el nuevo artista no sea el mismo que el anterior
        if (newArtist.name === currentArtists[1].name) {
            currentArtists.pop();
            currentArtists.push(randomItems[1]);
        } else {
            currentArtists.shift();
            currentArtists.push(newArtist);
        }
    }

    updateUI(currentArtists[0], currentArtists[1]);
}

function updateUI(artist1, artist2) {
    artistName1.textContent = artist1.name;
    artistImg1.src = artist1.img;
    statValue1.textContent = artist1.value.toLocaleString('en-US');

    artist2Question.classList.remove('hidden');
    artist2Stats.classList.add('hidden');
    artistName2.textContent = artist2.name;
    artistImg2.src = artist2.img;

    document.getElementById('artist-name2-stats').textContent = artist2.name;
}

function handleGuess(isMore) {
    if (isAnimating) return;

    const artist1 = currentArtists[0];
    const artist2 = currentArtists[1];
    const isCorrect = (isMore && artist2.value >= artist1.value) || (!isMore && artist2.value <= artist1.value);

    // Oculta la pregunta y muestra las estadísticas
    artist2Question.classList.add('hidden');
    artist2Stats.classList.remove('hidden');
    
    // Inicia la animación de conteo
    animateCountUp(statValue2, 0, artist2.value, 250, () => {
        if (isCorrect) {
            showFeedback(true);
            score++;
            scoreText.textContent = `Score: ${score}`;
            
            setTimeout(() => {
                generateCards();
            }, 1000);

        } else {
            showFeedback(false);
            endGame();
        }
    });
}

function endGame() {
    const finalArtistValue = currentArtists[1].value;

    yourScoreText.textContent = `Tu Score: ${score}`;
    
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('highScore', highScore);
    }
    yourHighscoreText.textContent = `Highscore: ${highScore}`;

    if (score > 10) {
        endScreenMessage.textContent = '¡GOOD JOB!';
        const randomGif = winningGifs[Math.floor(Math.random() * winningGifs.length)];
        endScreenGif.style.backgroundImage = `url("${randomGif}")`;
    } else {
        endScreenMessage.innerHTML = `¡GAME OVER! <br>The final artist had ${finalArtistValue.toLocaleString('en-US')} monthly listeners.`;
        const randomGif = losingGifs[Math.floor(Math.random() * losingGifs.length)];
        endScreenGif.style.backgroundImage = `url("${randomGif}")`;
    }
    
    endScreen.classList.remove('hidden');
}

// Event Listeners
moreBtn.addEventListener('click', () => handleGuess(true));
lessBtn.addEventListener('click', () => handleGuess(false));
playAgainBtn.addEventListener('click', startGame);

// Iniciar el juego al cargar la página
document.addEventListener('DOMContentLoaded', startGame);