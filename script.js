const text = document.getElementById("text");
const speakBtn = document.getElementById("speak");

speakBtn.onclick = () => {
    let speech = new SpeechSynthesisUtterance(text.value);
    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    window.speechSynthesis.speak(speech);
};
