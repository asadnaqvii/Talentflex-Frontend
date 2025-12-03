interface AnalysisScoreCardProps {
  title: string;
  overallScore: number;
  scores: Array<{
    label: string;
    value: number;
  }>;
}

export default function AnalysisScoreCard({
  title,
  overallScore,
  scores,
}: AnalysisScoreCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-[#3D80F8]";
    if (score >= 40) return "text-orange-500";
    return "text-red-500";
  };

  const getBarColor = (score: number) => {
    if (score >= 80) return "bg-green-500";
    if (score >= 60) return "bg-[#3D80F8]";
    if (score >= 40) return "bg-orange-500";
    return "bg-red-500";
  };

  return (
    <div className="bg-[#F6F6F6] rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-[#1A1A1A]">{title}</h3>
        <span className={`text-3xl font-bold ${getScoreColor(overallScore)}`}>
          {overallScore}%
        </span>
      </div>

      <div className="space-y-4">
        {scores.map((score, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-[#676767]">{score.label}</span>
              <span className={`text-sm font-bold ${getScoreColor(score.value)}`}>
                {score.value}%
              </span>
            </div>
            <div className="w-full bg-white rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${getBarColor(
                  score.value
                )}`}
                style={{ width: `${score.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
