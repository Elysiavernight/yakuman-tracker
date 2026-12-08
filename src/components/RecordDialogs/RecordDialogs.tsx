import type { Post } from "../../types";
import { useCatalog } from "../../providers/catalog";
import { Modal } from "../../components/index";

export function RecordDialogs({
  deleting,
  deleteBusy,
  proof,
  onCloseDelete,
  onCloseProof,
  onDelete,
}: {
  deleting: Post | null;
  deleteBusy: boolean;
  proof: Post | null;
  onCloseDelete: () => void;
  onCloseProof: () => void;
  onDelete: () => void;
}) {
  const { getYakuman } = useCatalog();
  return (
    <>
      {deleting && (
        <Modal
           title="Delete yakuman record?"
          onClose={() => !deleteBusy && onCloseDelete()}
        >
           <p className="mb-5 text-sm leading-relaxed text-secondary">
            This will permanently remove your{" "}
            {deleting.types.map((t) => getYakuman(t).name).join(" + ")} record
             and any attached screenshot.
          </p>
           <div className="flex flex-wrap items-center justify-end gap-2 border-t border-line pt-4">
            <button
               className="button button-secondary"
              onClick={() => onCloseDelete()}
              disabled={deleteBusy}
            >
               Cancel
            </button>
            <button
               className="button button-secondary text-danger"
              onClick={onDelete}
              disabled={deleteBusy}
            >
              {deleteBusy ? "Deleting…" : "Delete record"}
            </button>
          </div>
        </Modal>
      )}
      {proof && (
        <Modal
           title="Winning screenshot"
          onClose={() => onCloseProof()}
          wide
        >
          <img
            className="w-full object-contain"
            src={proof.image}
            alt={`Winning screenshot for ${proof.types.map((t) => getYakuman(t).name).join(" and ")}`}
          />
        </Modal>
      )}
    </>
  );
}
