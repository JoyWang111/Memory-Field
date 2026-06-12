import { getUploadConfigError, isBlobStorage } from "@/lib/upload-server";
import { getStorageConfigError, getStorageMode } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function GET() {
  const blobConfigured = isBlobStorage();
  const storageMode = getStorageMode();
  const uploadError = getUploadConfigError();
  const storageError = getStorageConfigError();

  return Response.json({
    ok: !uploadError && !storageError,
    storageMode,
    blobConfigured,
    redisConfigured: storageMode === "cloud",
    blobStoreId: Boolean(process.env.BLOB_STORE_ID),
    blobReadWriteToken: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
    uploadError,
    storageError,
    hint:
      uploadError ||
      storageError ||
      (storageMode === "local"
        ? "本地模式：数据保存在 data/ 文件夹"
        : "云端模式已就绪"),
  });
}
