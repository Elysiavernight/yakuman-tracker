import { useState, type FormEvent, type ClipboardEvent } from "react";
import type { User, Post } from "../types";
import { useCatalog } from "../providers/catalog";
import { Avatar, Icon, Modal, Tile } from "../components/index";
import { api, readImage, send } from "../utils/lib";
import { AvatarCropper } from "../components/AvatarCropper/AvatarCropper";

export function AuthForm({
  onClose,
  onSuccess,
  initial = "login",
}: {
  onClose: () => void;
  onSuccess: (user: User) => void;
  initial?: "login" | "signup";
}) {
  const [mode, setMode] = useState(initial);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const result = await api<{ user: User }>(
        `/auth/${mode}`,
        send("POST", data),
      );
      onSuccess(result.user);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <Modal
      title={mode === "login" ? "Log in" : "Create an account"}
      onClose={onClose}
    >
      <p className="mb-4 text-sm text-secondary">
        {mode === "login" ? "Log in to manage your yakuman records" : "Create an account to record your yakuman"}
      </p>
      <div className="segmented mb-5 rounded-xl border border-line bg-inset p-1" role="group" aria-label="Account action">
        <button
          className="segment flex-1"
          aria-pressed={mode === "login"}
          onClick={() => {
            setMode("login");
            setError("");
          }}
        >
          Log in
        </button>
        <button
          className="segment flex-1"
          aria-pressed={mode === "signup"}
          onClick={() => {
            setMode("signup");
            setError("");
          }}
        >
          Sign up
        </button>
      </div>
      <form
        onSubmit={submit}
        className="grid gap-4 [&>label]:text-sm [&_label>small]:mt-1 [&_label>small]:block [&_label>small]:text-xs [&_label>small]:text-muted"
        key={mode}
      >
        {mode === "signup" && (
          <label>
            Display name
            <input
              name="name"
              required
              maxLength={40}
              autoComplete="nickname"
            />
          </label>
        )}
        <label>
          Username
          <input
            name="username"
            required
            minLength={3}
            maxLength={24}
            pattern="[a-zA-Z0-9_]+"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
          />
          <small>3–24 letters, numbers, or underscores</small>
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            required
            minLength={8}
            maxLength={128}
            placeholder="At least 8 characters"
            autoComplete={
              mode === "login" ? "current-password" : "new-password"
            }
          />
        </label>
        {error && (
          <p
            className="rounded-lg border border-danger/20 px-3 py-2 text-sm text-danger"
            role="alert"
          >
            {error}
          </p>
        )}
        <button
          className="button button-primary w-full"
          type="submit"
          disabled={busy}
        >
          {busy
            ? mode === "login" ? "Logging in…" : "Creating account…"
            : mode === "login"
              ? "Log in"
              : "Create account"}
        </button>
      </form>
    </Modal>
  );
}

export function RecordForm({
  onClose,
  onSuccess,
  initialRecord,
}: {
  onClose: () => void;
  onSuccess: () => void;
  initialRecord?: Post;
}) {
  const { yakumans, tileIds, platforms, getYakuman } = useCatalog();
  const [types, setTypes] = useState<string[]>(() => [
    ...(initialRecord?.types ?? []),
  ]);

  const [hand, setHand] = useState<string[]>(() => [
    ...(initialRecord?.hand ?? []),
  ]);

  const [image, setImage] = useState(initialRecord?.image ?? "");

  const [imageName, setImageName] = useState(
    initialRecord?.image ? "Current screenshot" : "",
  );

  const [builder, setBuilder] = useState(Boolean(initialRecord?.hand.length));
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [query, setQuery] = useState("");
  const toggle = (id: string) =>
    setTypes((old) =>
      old.includes(id) ? old.filter((t) => t !== id) : [...old, id],
    );
  async function handlePaste(e: ClipboardEvent<HTMLDialogElement>) {
    const item = Array.from(e.clipboardData.items).find(
      (item) => item.kind === "file" && item.type.startsWith("image/"),
    );
    const file = item?.getAsFile();
    if (!file) {
      return;
    }
    e.preventDefault();
    try {
      const result = await readImage(file);
      setImage(result);
      setImageName(file.name || "pasted screenshot");
      setError("");
    } catch (err) {
      setError((err as Error).message);
    }
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!types.length) {
      setError("Choose the yakuman you obtained.");
      return;
    }
    if (hand.length && hand.length < 14) {
      setError(
        "Complete your hand with at least 14 tiles, or clear it to skip.",
      );
      return;
    }
    setBusy(true);
    try {
      await api(
        initialRecord
          ? `/posts/${encodeURIComponent(initialRecord.id)}`
          : "/posts",
        send(initialRecord ? "PATCH" : "POST", {
          ...Object.fromEntries(new FormData(e.currentTarget)),
          types,
          hand,
          image,
        }),
      );
      onSuccess();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <Modal
      title={
        initialRecord ? "Edit yakuman record" : "Record a yakuman"
      }
      onClose={onClose}
      onPaste={handlePaste}
      wide
    >
      <p className="mb-5 text-sm text-secondary">
        Select at least one yakuman type. The rest of the record is optional.
      </p>
      <form onSubmit={submit} className="grid gap-5 [&>label]:text-sm">
        <section>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm">
              Yakuman type{" "}
              <span className="ml-2 text-xs font-normal text-muted">
                Required
              </span>
            </h3>
            <span className="text-xs text-muted">Select all that apply</span>
          </div>
          <div className="search-field">
            <Icon name="search" />
            <input
              aria-label="Search yakuman types"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search yakuman"
            />
          </div>
          <div className="mt-2 grid max-h-72 grid-cols-2 gap-2 overflow-auto overscroll-contain p-1 max-sm:grid-cols-1">
            {yakumans
              .filter((y) =>
                `${y.name} ${y.english} ${y.japanese}`
                  .toLowerCase()
                  .includes(query.toLowerCase()),
              )
              .map((y) => (
                <button
                  type="button"
                  key={y.id}
                  aria-pressed={types.includes(y.id)}
                  className="group flex min-w-0 items-center justify-between gap-2 rounded-lg border border-line bg-inset px-3 py-2 text-left hover:bg-raised focus-visible:-outline-offset-2 aria-pressed:bg-raised [&>span:first-child]:min-w-0 [&_strong]:block [&_strong]:text-sm [&_strong]:font-medium [&_small]:block [&_small]:text-xs [&_small]:text-muted"
                  onClick={() => toggle(y.id)}
                >
                  <span>
                    <strong>{y.name}</strong>
                    <small>{y.english}</small>
                  </span>
                  <span className="flex items-center gap-2 text-xs text-muted">
                    {y.multiplier === 2 ? (
                      <span>2×</span>
                    ) : (
                      <span lang="ja" className="max-w-12">{y.japanese}</span>
                    )}
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-sm border border-muted group-aria-pressed:border-accent group-aria-pressed:bg-accent group-aria-pressed:text-accent-ink">
                      {types.includes(y.id) && <Icon name="check" />}
                    </span>
                  </span>
                </button>
              ))}
          </div>
          {types.length > 0 && (
            <p className="mx-1 mt-2 flex items-start gap-2 text-xs text-secondary [&>svg]:shrink-0">
              <Icon name="check" />
              {types.map((id) => getYakuman(id).name).join(" + ")}
            </p>
          )}
        </section>
        <section className="rounded-xl border border-line">
          <button
            type="button"
            className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl bg-inset px-4 py-2 text-sm hover:bg-raised aria-expanded:rounded-b-none [&>span]:flex [&>span]:flex-wrap [&>span]:items-center [&>span]:gap-2 [&_strong]:font-medium [&>svg]:text-muted"
            aria-expanded={builder}
            onClick={() => setBuilder(!builder)}
          >
            <span>
              <Icon name="tiles" />
              <strong>Build your hand</strong>
              <span className="text-xs font-normal text-muted">
                Optional
              </span>
            </span>
            <Icon name={builder ? "close" : "plus"} />
          </button>
          {builder && (
            <div className="p-3 sm:p-4">
              <p className="text-xs text-muted">
                Choose 14 tiles (up to 18 with quads). Click a selected tile to
                remove it. The final tile is the winning tile.
              </p>
              <div className="mt-3 flex min-h-20 flex-wrap items-center justify-center gap-1 rounded-lg border border-dashed border-line bg-inset px-2 py-3 text-xs">
                {hand.length ? (
                  hand.map((id, i) => (
                    <Tile
                      id={id}
                      key={i}
                      onClick={() => setHand(hand.filter((_, j) => j !== i))}
                      winning={i === hand.length - 1}
                    />
                  ))
                ) : (
                  <span className="text-muted">
                    Your winning hand goes here
                  </span>
                )}
              </div>
              <div className="mt-1 mb-2 flex items-center justify-between text-xs text-muted">
                <span>
                  {hand.length} / 14{hand.length > 14 ? " + quads" : ""} tiles
                </span>
                <button
                  type="button"
                  className="button button-quiet px-2 text-xs"
                  onClick={() => setHand([])}
                >
                  Clear hand
                </button>
              </div>
              <div className="grid gap-3 [&_button:enabled:hover]:outline-1 [&_button:enabled:hover]:outline-offset-1 [&_button:enabled:hover]:outline-accent">
                {["m", "p", "s", "z"].map((suit, i) => (
                  <div
                    className="flex flex-col items-start gap-2 [&>span]:shrink-0 [&>span]:text-xs [&>span]:text-muted [&>div]:flex [&>div]:flex-wrap [&>div]:gap-1 sm:flex-row sm:items-center sm:gap-3 sm:[&>span]:w-20"
                    key={suit}
                  >
                    <span>
                      {["Characters", "Circles", "Bamboo", "Honors"][i]}
                    </span>
                    <div>
                      {tileIds
                        .filter((t) => t.endsWith(suit))
                        .map((id) => (
                          <Tile
                            key={id}
                            id={id}
                            disabled={
                              hand.length >= 18 ||
                              hand.filter((t) => t === id).length >= 4
                            }
                            onClick={() => setHand([...hand, id])}
                          />
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
         <div className="grid gap-4 [&>label]:text-sm sm:grid-cols-2">
          <label>
            Played on{" "}
             <span className="ml-2 text-xs font-normal text-muted">
              Optional
            </span>
            <select
              name="platform"
              defaultValue={initialRecord?.platform ?? "Other"}
            >
              {platforms.map((platform) => (
                <option key={platform} value={platform}>
                  {platform}
                </option>
              ))}
            </select>
          </label>
          <label>
            Game link{" "}
             <span className="ml-2 text-xs font-normal text-muted">
              Optional
            </span>
            <input
              name="gameLink"
              type="url"
              defaultValue={initialRecord?.gameLink ?? ""}
               placeholder="https://"
              maxLength={2000}
            />
          </label>
        </div>
        <label className="text-sm">
          Screenshot{" "}
           <span className="ml-2 text-xs font-normal text-muted">
            Optional
          </span>
           <span className="relative mt-2 flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed border-line bg-inset p-4 text-center focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent [&>strong]:max-w-full [&>strong]:text-sm [&>strong]:font-medium [&>strong]:[overflow-wrap:anywhere] [&>svg]:text-muted [&>input]:absolute [&>input]:inset-0 [&>input]:m-0 [&>input]:size-full [&>input]:cursor-pointer [&>input]:opacity-0 [&>img]:max-h-44 [&>img]:rounded-sm [&>img]:object-contain">
            {image ? (
              <img src={image} alt="Proof preview" />
            ) : (
               <Icon name="upload" />
            )}
            <strong>
              {imageName || "Choose a screenshot or paste an image"}
            </strong>
            <span className="text-xs text-muted">
               PNG, JPG, WebP or GIF · up to 5 MB
            </span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                try {
                  setImage(await readImage(file));
                  setImageName(file.name);
                  setError("");
                } catch (err) {
                  setError((err as Error).message);
                }
              }}
            />
          </span>
        </label>
        {image && (
          <button
            type="button"
             className="button button-quiet justify-self-start"
            onClick={() => {
              setImage("");
              setImageName("");
            }}
          >
            Remove screenshot
          </button>
        )}
        <label>
           Notes{" "}
           <span className="ml-2 text-xs font-normal text-muted">
            Optional
          </span>
          <textarea
            name="description"
            defaultValue={initialRecord?.description ?? ""}
            rows={3}
            maxLength={2000}
             placeholder="What happened in this hand?"
          />
        </label>
        {error && (
          <p
             className="rounded-lg border border-danger/20 px-3 py-2 text-sm text-danger"
            role="alert"
          >
            {error}
          </p>
        )}
         <div className="flex flex-wrap items-center justify-end gap-2 border-t border-line pt-4">
          <button
            type="button"
             className="button button-secondary"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
             className="button button-primary"
            disabled={busy || !types.length}
          >
             <Icon name={initialRecord ? "edit" : "plus"} />
            {busy
               ? "Saving…"
              : initialRecord
                ? "Save changes"
                : "Record yakuman"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export function EditProfile({
  user,
  onClose,
  onSuccess,
}: {
  user: User;
  onClose: () => void;
  onSuccess: (u: User) => void;
}) {
  const [avatar, setAvatar] = useState(user.avatar);
  const [cropSource, setCropSource] = useState<string | null>(null);
  const [photoLoading, setPhotoLoading] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || photoLoading || cropSource) return;
    setBusy(true);
    setError("");
    try {
      const result = await api<{ user: User }>(
        "/profile",
        send("PATCH", {
          ...Object.fromEntries(new FormData(e.currentTarget)),
          avatar,
        }),
      );
      onSuccess(result.user);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
     <Modal title="Edit profile" onClose={onClose}>
      <form
        onSubmit={submit}
         className="grid gap-4 [&_label]:text-sm"
      >
         <div className="flex flex-wrap items-center gap-3 [&>label]:relative [&>label]:overflow-hidden [&>label:focus-within]:outline-2 [&>label:focus-within]:outline-offset-4 [&>label:focus-within]:outline-accent">
          <Avatar user={{ ...user, avatar }} large />
           <label className="button button-secondary cursor-pointer">
            Change photo
            <input
              className="sr-only"
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              disabled={busy || photoLoading || Boolean(cropSource)}
              onChange={async (e) => {
                const f = e.target.files?.[0];
                e.target.value = "";
                if (!f) return;
                setPhotoLoading(true);
                try {
                  setCropSource(await readImage(f));
                  setError("");
                } catch (err) {
                  setError((err as Error).message);
                } finally {
                  setPhotoLoading(false);
                }
              }}
            />
          </label>
          {avatar && (
            <button
              type="button"
               className="button button-quiet"
              disabled={busy || photoLoading || Boolean(cropSource)}
              onClick={() => setAvatar("")}
            >
              Remove
            </button>
          )}
        </div>
        {photoLoading && (
          <p role="status" className="text-xs text-muted">
            Opening photo…
          </p>
        )}
        {cropSource && (
          <AvatarCropper
            source={cropSource}
            onApply={(image) => {
              setAvatar(image);
              setCropSource(null);
              setError("");
            }}
            onCancel={() => setCropSource(null)}
          />
        )}
        <label>
          Display name
          <input name="name" defaultValue={user.name} required maxLength={40} />
        </label>
        <label>
          Pronouns{" "}
          <span className="text-xs font-normal text-muted">(optional)</span>
          <input
            name="pronouns"
            defaultValue={user.pronouns ?? ""}
            maxLength={40}
             placeholder="e.g. they/them"
          />
        </label>
        <label>
           Bio
          <textarea
            name="bio"
            defaultValue={user.bio}
            maxLength={300}
            rows={3}
          />
        </label>
         <p className="text-xs text-muted">Username: @{user.username}</p>
        {error && (
          <p
             className="rounded-lg border border-danger/20 px-3 py-2 text-sm text-danger"
            role="alert"
          >
            {error}
          </p>
        )}
        <button
           className="button button-primary w-full"
          type="submit"
          disabled={busy || photoLoading || Boolean(cropSource)}
        >
          {busy ? "Saving…" : "Save changes"}
           <Icon name="check" />
        </button>
      </form>
    </Modal>
  );
}
