import CompressionLandingPage, {
  getCompressionMetadata,
} from "../../components/compressor/CompressionLandingPage";

export const metadata = getCompressionMetadata(200);

export default function Page() {
  return <CompressionLandingPage size={200} />;
}