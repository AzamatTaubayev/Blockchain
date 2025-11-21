// --- Адрес твоего контракта (из Remix) ---
const contractAddress = "0x611820F240C2Cf8d835106C105E711408D3d443E";

// --- ABI контракта (из Remix) ---
const abi = [
	{
		"inputs": [],
		"name": "getNote",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_note",
				"type": "string"
			}
		],
		"name": "setNote",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	}
];



// --- Глобальные переменные ---
let provider;
let signer;
let contract;

// --- Подключение MetaMask ---
async function connectWallet() {
  try {
    // Создаём провайдер и запрашиваем аккаунты
    provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);

    // Получаем текущий аккаунт (signer)
    signer = await provider.getSigner();
    const address = await signer.getAddress();

    // Создаём экземпляр контракта с signer
    contract = new ethers.Contract(contractAddress, abi, signer);
    alert("MetaMask успешно подключен!");
  } catch (err) {
    console.error("Ошибка при подключении MetaMask:", err);
  }
}

// --- Устанавливаем заметку ---
async function setNote() {
  if (!contract) return alert("Сначала подключи MetaMask!");
  const note = document.getElementById("note").value.trim();
  if (!note) return alert("Поле заметки пустое!");

  try {
    const tx = await contract.setNote(note);
    console.log("⏳ Транзакция отправлена:", tx.hash);
    await tx.wait();
    alert("✅ Заметка сохранена в блокчейне!");
  } catch (err) {
    console.error("Ошибка при записи заметки:", err);
  }
}

// --- Получаем заметку ---
async function getNote() {
  if (!contract) return alert("Сначала подключи MetaMask!");
  try {
    const note = await contract.getNote();
    document.getElementById("result").innerText = note;
    console.log("📖 Заметка из блокчейна:", note);
  } catch (err) {
    console.error("Ошибка при чтении заметки:", err);
  }
}

// --- Автоматическое подключение при загрузке ---
window.addEventListener("load", connectWallet);