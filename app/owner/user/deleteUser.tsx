"use client";

import { IUser } from "@/app/types";
import { BASE_API_URL } from "@/global";
import { drop } from "@/lib/api-brigde";
import { getCookie } from "@/lib/client-cookie";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { toast } from "react-toastify";
import { ButtonPrimary, ButtonDanger, ButtonWarning } from "@/components/buttonComponent";
import Modal from "@/components/modal";

const DeleteUser = ({ selectedUser }: { selectedUser: IUser }) => {
  const [isShow, setIsShow] = useState<boolean>(false);
  const [isConfirming, setIsConfirming] = useState<boolean>(false);
  const [user, setUser] = useState<IUser>({ ...selectedUser });
  const router = useRouter();
  const TOKEN = getCookie("token") || "";

  const openModal = () => {
    setUser({ ...selectedUser });
    setIsShow(true);
    setIsConfirming(false);
  };

  const handleDelete = async (e: FormEvent) => {
    try {
      e.preventDefault();
      const url = `${BASE_API_URL}/user/${selectedUser.id}`;
      const { data } = await drop(url, TOKEN);
      if (data?.status) {
        setIsShow(false);
        toast(data?.message, {
          hideProgressBar: true,
          containerId: "toastUser",
          type: "success",
        });
        setTimeout(() => router.refresh(), 1000);
      } else {
        toast(data?.message, {
          hideProgressBar: true,
          containerId: "toastUser",
          type: "warning",
        });
      }
    } catch (error) {
      console.error(error);
      toast("Something went wrong", {
        hideProgressBar: true,
        containerId: "toastUser",
        type: "error",
      });
    }
  };

  return (
    <div>
      <ButtonDanger type="button" onClick={openModal}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 
            19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 
            2.25 0 0 1-2.244-2.077L4.772 
            5.79m14.456 0a48.108 48.108 0 0 
            0-3.478-.397m-12 
            .562c.34-.059.68-.114 
            1.022-.165m0 
            0a48.11 48.11 0 0 
            1 3.478-.397m7.5 
            0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 
            51.964 0 0 0-3.32 0c-1.18.037-2.09 
            1.022-2.09 2.201v.916m7.5 0a48.667 
            48.667 0 0 0-7.5 0"
          />
        </svg>
      </ButtonDanger>

      <Modal isShow={isShow} onClose={setIsShow}>
        <form onSubmit={handleDelete}>
          {/* Header */}
          <div className="sticky top-0 bg-white px-5 pt-5 pb-3 shadow">
            <div className="flex items-center">
              <div className="flex flex-col">
                <strong className="font-bold text-2xl text-red-600">
                  Delete User
                </strong>
                <small className="text-slate-400 text-sm">
                  Are you sure about this action?
                </small>
              </div>
              <button
                type="button"
                className="ml-auto text-slate-400 hover:text-red-600"
                onClick={() => setIsShow(false)}
              >
                ✕
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="p-5 text-gray-700">
            {!isConfirming ? (
              <p>
                Are you sure you want to delete user{" "}
                <strong>{user.name}</strong>? <br />
                This action cannot be undone.
              </p>
            ) : (
              <p className="text-red-600 font-semibold">
                ⚠️ Final confirmation: Delete user <strong>{user.name}</strong>?
              </p>
            )}
          </div>

          {/* Footer */}
          <div className="p-5 flex justify-end gap-2 border-t">
            {!isConfirming ? (
              <>
                <ButtonPrimary type="button" onClick={() => setIsShow(false)}>
                  Cancel
                </ButtonPrimary>
                <ButtonWarning type="button" onClick={() => setIsConfirming(true)}>
                  Continue
                </ButtonWarning>
              </>
            ) : (
              <>
                <ButtonPrimary type="button" onClick={() => setIsConfirming(false)}>
                  Back
                </ButtonPrimary>
                <ButtonDanger type="submit">Confirm Delete</ButtonDanger>
              </>
            )}
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default DeleteUser;