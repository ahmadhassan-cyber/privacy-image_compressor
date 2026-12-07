import CompressionLandingPage, {
  getCompressionMetadata,
} from "../../components/compressor/CompressionLandingPage";

export const metadata = getCompressionMetadata(20);

export default function Page() {
  return <CompressionLandingPage size={20} />;
}