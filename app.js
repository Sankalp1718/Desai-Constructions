import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./supabase-config.js";

const supabaseReady =
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("YOUR-PROJECT") &&
  !SUPABASE_ANON_KEY.includes("YOUR_SUPABASE");
const supabase = supabaseReady ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
const accountButton = document.querySelector("#account-button");
const authDialog = document.querySelector("#auth-dialog");
const authForm = document.querySelector("#auth-form");
const authFeedback = document.querySelector("#auth-feedback");
const bookingFeedback = document.querySelector("#booking-feedback");
const toast = document.querySelector("#toast");
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 3600);
}

function openAuth() {
  authFeedback.textContent = supabaseReady
    ? ""
    : "Add your Supabase URL and anon key to supabase-config.js to enable accounts.";
  if (!authDialog.open) authDialog.showModal();
}

async function updateAccountButton() {
  if (!supabase) {
    accountButton.textContent = "Sign in";
    return;
  }
  const { data: { session }, error } = await supabase.auth.getSession();
  if (error) {
    authFeedback.textContent = `Could not check your session: ${error.message}`;
    return;
  }
  accountButton.textContent = session ? "Sign out" : "Sign in";
}

accountButton.addEventListener("click", async () => {
  if (!supabase) {
    openAuth();
    return;
  }
  const { data: { session }, error } = await supabase.auth.getSession();
  if (error) {
    showToast(`Could not check your session: ${error.message}`);
    return;
  }
  if (!session) {
    openAuth();
    return;
  }
  const { error: signOutError } = await supabase.auth.signOut();
  if (signOutError) {
    showToast(`Sign out failed: ${signOutError.message}`);
    return;
  }
  showToast("You’ve signed out. See you again soon!");
  await updateAccountButton();
});

document.querySelector("#footer-account-button").addEventListener("click", openAuth);
document.querySelector("#close-dialog").addEventListener("click", () => authDialog.close());
authDialog.addEventListener("click", (event) => {
  if (event.target === authDialog) authDialog.close();
});

async function submitAuth(mode) {
  if (!supabase) {
    authFeedback.textContent = "Configure Supabase in supabase-config.js before creating an account or signing in.";
    return;
  }
  if (!authForm.reportValidity()) return;

  const formData = new FormData(authForm);
  const email = String(formData.get("email"));
  const password = String(formData.get("password"));
  authFeedback.textContent = mode === "signup" ? "Creating your account…" : "Signing you in…";

  const result = mode === "signup"
    ? await supabase.auth.signUp({ email, password })
    : await supabase.auth.signInWithPassword({ email, password });

  if (result.error) {
    authFeedback.textContent = result.error.message;
    return;
  }
  if (mode === "signup" && !result.data.session) {
    authFeedback.textContent = "Check your inbox to confirm your email, then come back to sign in.";
    return;
  }
  authFeedback.textContent = "You’re all set. Welcome to Casa Solara!";
  await updateAccountButton();
  window.setTimeout(() => authDialog.close(), 1100);
}

document.querySelector("#sign-in-button").addEventListener("click", () => submitAuth("signin"));
document.querySelector("#sign-up-button").addEventListener("click", () => submitAuth("signup"));

supabase?.auth.onAuthStateChange(() => updateAccountButton());
updateAccountButton();

const checkIn = document.querySelector("#check-in");
const checkOut = document.querySelector("#check-out");
const today = new Date();
const todayString = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
checkIn.min = todayString;
checkOut.min = todayString;

checkIn.addEventListener("change", () => {
  checkOut.min = checkIn.value || todayString;
  if (checkOut.value && checkOut.value <= checkIn.value) checkOut.value = "";
});

document.querySelector("#booking-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const destination = document.querySelector("#destination").value;
  const startDate = checkIn.value;
  const endDate = checkOut.value;
  const guests = Number(document.querySelector("#guests").value);
  bookingFeedback.textContent = "";

  if (endDate <= startDate) {
    bookingFeedback.textContent = "Check-out must be after check-in.";
    return;
  }
  if (!supabase) {
    bookingFeedback.textContent = "Search is ready to connect. Add your Supabase project details to enable reservations.";
    return;
  }

  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError) {
    bookingFeedback.textContent = `Could not verify your account: ${userError.message}`;
    return;
  }
  if (!user) {
    openAuth();
    authFeedback.textContent = "Sign in or create an account to request this stay.";
    return;
  }

  bookingFeedback.textContent = "Sending your stay request…";
  const { error } = await supabase.from("reservations").insert({
    user_id: user.id,
    destination,
    check_in: startDate,
    check_out: endDate,
    guests,
  });
  if (error) {
    bookingFeedback.textContent = `Your request could not be saved: ${error.message}`;
    return;
  }
  bookingFeedback.textContent = "Your stay request is in! Our team will be in touch.";
  form.reset();
  checkIn.min = todayString;
  checkOut.min = todayString;
});

document.querySelectorAll("[data-save]").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("is-saved");
    button.textContent = button.classList.contains("is-saved") ? "♥" : "♡";
    button.setAttribute("aria-pressed", String(button.classList.contains("is-saved")));
  });
});

const menuButton = document.querySelector("#menu-button");
const mainNav = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});
