import type { Metadata } from "next";
import Link from "next/link";
import { MoreGuides } from "../MoreGuides";
import { ThemedImg } from "../../ThemedImg";

export const metadata: Metadata = {
  title: "Unlock with a password",
  description:
    "Set an unlock password, open the silo with it on any device, change or remove it, and what to do if you forget it or someone learns it.",
};

export default function UnlockPassword() {
  return (
    <main id="main" className="wrap prose">
      <h1>Unlock with a password</h1>
      <p className="lead">
        A silo can open with a password you type, on every device, with
        nothing to buy. It is optional and weaker than a key: whoever copies
        your storage can try passwords on it without you knowing.{" "}
        <Link href="/security/password/">
          The unlock password, and why a key is safer
        </Link>{" "}
        has the numbers. If you choose one, this is how it works.
      </p>

      <nav className="toc" aria-label="On this page">
        <p className="toc-head">On this page</p>
        <ol>
          <li>
            <a href="#before-you-start">Before you start</a>
          </li>
          <li>
            <a href="#on-a-new-silo">On a new silo</a>
          </li>
          <li>
            <a href="#on-a-silo-you-have">On a silo you have</a>
          </li>
          <li>
            <a href="#unlocking">Unlocking</a>
          </li>
          <li>
            <a href="#another-device">Another device</a>
          </li>
          <li>
            <a href="#confirming-changes">Confirming changes</a>
          </li>
          <li>
            <a href="#change-or-remove">Change or remove it</a>
          </li>
          <li>
            <a href="#if-you-forget-it">If you forget it</a>
          </li>
          <li>
            <a href="#if-someone-knows-it">If someone knows it</a>
          </li>
        </ol>
      </nav>

      <h2 id="before-you-start">Before you start</h2>
      <ul>
        <li>
          The password needs desktop 1.7 and the phone apps 1.5. Update
          SilentSilo on every device first: a device on an older version
          cannot use it, and opens the silo only with a key or the recovery
          code.
        </li>
        <li>
          A silo with a password always keeps its recovery code. It is the
          way back if the password is forgotten, so the app does not let the
          silo go without one.
        </li>
        <li>
          Pick a long one. The app suggests four random words, which is
          enough. It refuses a password that is easy to guess, and asks you
          to tick a warning for one that is only fair.
        </li>
      </ul>

      <h2 id="on-a-new-silo">On a new silo</h2>
      <ol>
        <li>
          Under <strong>New silo</strong>, give it a name and a folder, and
          click <strong>Create silo</strong>.
        </li>
        <li>
          On <strong>Set up unlocking</strong>, choose{" "}
          <strong>Use a password</strong>.
        </li>
        <li>
          Type it under <strong>New unlock password</strong> and again under{" "}
          <strong>Type it again</strong>, or click{" "}
          <strong>Suggest a phrase</strong> and write the four words down.
          The line under the fields says how hard it is to guess.
        </li>
        <li>
          Click <strong>Use this password</strong>, then make the recovery
          code and keep it on paper, as in{" "}
          <Link href="/tutorials/first-silo/#the-recovery-code">
            your first silo
          </Link>
          .
        </li>
      </ol>
      <figure className="tut-shot">
        <ThemedImg
          base="/shots/tut-password-choose"
          alt="Choose an unlock password, with a suggested four-word phrase rated strong"
          width={1200}
          height={800}
          sizes="(max-width: 52rem) 100vw, 47rem"
        />
      </figure>
      <p>
        You can add a security key, Windows Hello or Touch ID later under{" "}
        <strong>Settings &gt; Unlocking</strong>. The password keeps working
        beside it.
      </p>

      <h2 id="on-a-silo-you-have">On a silo you have</h2>
      <ol>
        <li>
          Open the silo, then <strong>Settings &gt; Unlocking</strong> and{" "}
          <strong>Add a password</strong>. On the phone, it is under{" "}
          <strong>Keys</strong>.
        </li>
        <li>
          Confirm with your key if the app asks, then type the password
          twice and click <strong>Use this password</strong>.
        </li>
      </ol>
      <p>
        Your other devices take it at their next sync, and the desktop app
        says so. From then on it opens the silo on each of them.
      </p>

      <h2 id="unlocking">Unlocking</h2>
      <p>
        On a device with a key, the unlock screen asks for the key first.
        Click <strong>Use the unlock password</strong> to type the password
        instead, and <strong>Use a key instead</strong> to go back. On a
        device that has only the password, the screen asks for it straight
        away.
      </p>
      <figure className="tut-shot">
        <ThemedImg
          base="/shots/tut-password-unlock"
          alt="The unlock screen of a silo that opens with its unlock password"
          width={1200}
          height={800}
          sizes="(max-width: 52rem) 100vw, 47rem"
        />
      </figure>
      <p>
        After a few wrong passwords, every try after that waits a little
        longer, up to five minutes. That slows down someone at your keyboard. It does not
        slow down someone working on a copy of your storage, which is why the
        length of the password matters.
      </p>

      <h2 id="another-device">Another device</h2>
      <ol>
        <li>
          Install SilentSilo and choose{" "}
          <strong>Set up from backup storage</strong>.
        </li>
        <li>
          Connect the same storage. The app finds the silo and says it also
          has an unlock password.
        </li>
        <li>
          Choose <strong>Set up with the unlock password</strong> and type
          it.
        </li>
      </ol>
      <p>
        On a phone, the app then offers to make a key of its own, opened by
        your fingerprint or Face ID. Say yes if you can: the phone then
        unlocks with a touch, and autofill and passkeys need that key. The
        password does not work for them.
      </p>

      <h2 id="confirming-changes">Confirming changes</h2>
      <p>
        Some actions ask who you are again, even with the silo open: showing
        a protected entry, adding or removing a key, a new recovery code,
        filling a login in the browser, an SSH signature, auto-type, and
        changing the password itself. A device that has a key asks for the
        key. A device that opens the silo only with the password shows{" "}
        <strong>Confirm with your unlock password</strong> and asks you to
        type it.
      </p>

      <h2 id="change-or-remove">Change or remove it</h2>
      <p>
        Both are under <strong>Settings &gt; Unlocking</strong>, or{" "}
        <strong>Keys</strong> on the phone, and both ask for the current
        password or a key first.
      </p>
      <ul>
        <li>
          <strong>Change password</strong> replaces it on every device at
          their next sync. The desktop app tells you to use the new one.
        </li>
        <li>
          <strong>Remove password</strong> stops it opening the silo at the
          next sync on every device a key opens. A device where only the
          password opens the silo keeps it, and says so, until a key is
          added there. When the password is the only way in besides the
          recovery code, the app asks you to add a key first.
        </li>
      </ul>
      <p>
        Storage that keeps old versions of files, or a{" "}
        <Link href="/tutorials/copies-nothing-can-erase/">
          copy that refuses deletes
        </Link>
        , still holds the old password&apos;s copy of the silo&apos;s key.
        If that matters, replace the encryption key as below.
      </p>

      <h2 id="if-you-forget-it">If you forget it</h2>
      <p>
        On the unlock screen, click{" "}
        <strong>Forgot the password? Use your recovery code</strong>, type
        the code, then set a new password under{" "}
        <strong>Settings &gt; Unlocking</strong>. A key you added opens the
        silo too. Without the password, a key or the code, we have no way to
        open the silo for you.
      </p>

      <h2 id="if-someone-knows-it">If someone knows it</h2>
      <p>
        Whoever knows the password can do everything you can, from any copy
        of your storage. Changing it is not enough, because a copy they
        already took still opens with the old one.
      </p>
      <ol>
        <li>
          Under <strong>Settings &gt; Unlocking</strong>, click{" "}
          <strong>Think someone knows it? Replace the encryption key</strong>
          .
        </li>
        <li>
          Untick <strong>Keep the unlock password</strong>, and finish the
          change.
        </li>
        <li>
          Set a new password afterwards, and add your keys again on the
          other devices if the app asks.
        </li>
      </ol>
      <MoreGuides />
    </main>
  );
}
