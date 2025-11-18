import { SendIcon, User2Icon } from "lucide-react";
import { Form } from "react-router";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
} from "~/components/ui/card";
import MessageBubble from "../components/message-bubble";
import { Input } from "~/components/ui/input";
import type { Route } from "./+types/my-project";

export const action = async ({ request }: Route.ActionArgs) => {
  const formData = await request.formData();
  const answers = Object.fromEntries(formData);
  console.log(Object.values(answers).map((str) => Number(str)));
};

interface Question {
  question: string;
  options: string[];
}

const questions: Question[] = [
  {
    question: "최종 디자인을 승인하시겠습니까?",
    options: ["승인", "수정 요청", "재검토 필요"],
  },
  {
    question: "샘플 시제품의 품질은 어떠한가요?",
    options: ["불량", "보통", "양호", "매우 우수"],
  },
  {
    question: "제조업체 견적 및 납기 조건을 승인하시겠습니까?",
    options: ["승인", "가격 재협상 필요", "업체 변경 필요"],
  },
  {
    question:
      "제출된 생산물량 및 입고 보고서를 기준으로 생산 완료를 승인하시겠습니까?",
    options: ["승인", "샘플 재검증 필요", "문서 보완 필요"],
  },
];

export default function Survey() {
  return (
    <div className="grid grid-cols-3 w-screen gap-3">
      <Card className="col-span-2">
        <CardHeader>
          <CardTitle className="font-extrabold text-3xl">
            Sample Project
          </CardTitle>
          <CardDescription>
            This is a sample Project. Let's join to support Project
          </CardDescription>
        </CardHeader>
        <CardContent></CardContent>

        {false ? (
          <CardContent className="overflow-y-auto h-[70vh]">
            <h1 className="font-semibold text-xl pb-4">Survey Progress</h1>
            <div className="gap-5 grid grid-cols-2">
              {questions.map((q, i) => (
                <div className="flex flex-col">
                  <h1 className="font-bold">{q.question}</h1>
                  <div className="flex flex-col pl-2 gap-1">
                    {q.options.map((o, j) => (
                      <div className="flex flex-row justify-center items-center relative">
                        <div className="left-2 absolute text-xs font-semibold text-emerald-50">
                          {o}
                        </div>
                        <div className="w-full bg-gray-200 h-5 rounded-full">
                          <div className="bg-primary/30 w-14 h-5 rounded-full"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        ) : (
          <CardContent className="overflow-y-auto h-[70vh]">
            <Card className="col-span-2">
              <CardHeader>
                <CardTitle>MileStones</CardTitle>
                <CardDescription>Check the MileStone Progess</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="font-sans text-sm">
                  <div className="flex items-start flex-wrap gap-3">
                    {/* M-001 */}
                    <div className="p-3 border border-gray-400 rounded-lg bg-white shadow-sm">
                      <div className="font-bold">M-001</div>
                      <div>디자인 확정</div>
                      <div>0.5 BTC (complete)</div>
                    </div>

                    <div className="text-lg">→</div>

                    {/* M-002 */}
                    <div className="p-3 border border-gray-400 rounded-lg bg-white shadow-sm">
                      <div className="font-bold">M-002</div>
                      <div>시제품 제작(완)</div>
                      <div>1.0 BTC (complete)</div>
                    </div>

                    <div className="text-lg">→</div>

                    {/* M-003 */}
                    <div className="p-3 border border-gray-400 rounded-lg bg-white shadow-sm">
                      <div className="font-bold">M-003</div>
                      <div>제조업체 확정</div>
                      <div>0.7 BTC (complete)</div>
                    </div>

                    <div className="text-lg">→</div>

                    {/* M-004 */}
                    <div className="p-3 border border-gray-400 rounded-lg bg-white shadow-sm">
                      <div className="font-bold">M-004</div>
                      <div>대량 생산 완료</div>
                      <div>2.0 BTC (in progress)</div>
                      <Button className="h-8 w-8 rounded-full mr-1 bg-red-300">
                        -
                      </Button>
                    </div>

                    <div className="text-lg">→</div>

                    <div className="p-3 border border-gray-400 rounded-lg bg-white shadow-sm">
                      <Button className="h-8 w-8 rounded-full mr-1 bg-gray-300">
                        +
                      </Button>
                    </div>

                    <div className="text-lg">→</div>

                    {/* M-005 */}
                    <div className="p-3 border border-gray-400 rounded-lg bg-white shadow-sm">
                      <div className="font-bold">M-005</div>
                      <div>배송·완료 보고</div>
                    </div>
                    <div className="text-lg">→</div>
                    <div className="p-3 border border-gray-400 rounded-lg bg-white shadow-sm">
                      <Button className="h-8 w-8 rounded-full mr-1 bg-gray-300">
                        +
                      </Button>
                    </div>

                    <div className="p-3 border border-gray-400 rounded-lg bg-white shadow-sm">
                      <Form className="flex flex-row items-center relative w-full">
                        <div className="flex flex-row">
                          <div className="font-bold text-2xl"> 2.3BTC</div>
                          <Button
                            className="flex flex-row items-center"
                            type="submit"
                          >
                            Receive
                          </Button>
                        </div>
                      </Form>
                    </div>
                    <div className="p-3 border border-gray-400 rounded-lg bg-white shadow-sm">
                      <Form className="flex flex-row items-center relative w-full">
                        <div className="flex flex-row">
                          <div className="font-bold text-2xl"> SDK</div>
                          <Button
                            className="flex flex-row items-center"
                            type="submit"
                          >
                            Update&download
                          </Button>
                        </div>
                      </Form>
                    </div>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="flex-row gap-2"></CardFooter>
            </Card>
            <Form method="post" className="grid grid-cols-2">
              {questions.map((q, i) => (
                <div className="flex flex-col">
                  <span className="mt-5 mb-1">{q.question}</span>
                  {q.options.map((o, j) => (
                    <label className="flex items-center gap-1">
                      <Input
                        type="radio"
                        name={i.toString()}
                        value={j.toString()}
                        className="hidden peer"
                      ></Input>
                      <span className="w-4 h-4 rounded-full border-2 peer-checked:bg-primary"></span>
                      <span className="font-semibold">{o}</span>
                    </label>
                  ))}
                </div>
              ))}
              <Button type="submit" className="w-full mt-3">
                Submit
              </Button>
            </Form>
          </CardContent>
        )}
      </Card>
      <Card className="col-span-1 flex flex-col">
        <CardHeader>
          <CardTitle>Item Image</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-5 overflow-y-auto h-[70vh]">
          <CardContent>
            <img
              className="rounded-2xl w-2xs"
              src={
                "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/1.gif"
              }
            />
          </CardContent>
          <div className="font-semibold"> Live Chat</div>
          {Array.from({ length: 20 }).map((_, i) => (
            <MessageBubble sender={i % 2 == 0} />
          ))}
        </CardContent>
        <CardFooter className="w-full">
          <Form className="flex flex-row items-center relative w-full">
            <input
              type="text"
              placeholder="type a message..."
              className="border w-full h-8 rounded-2xl px-2 text-xs"
            />
            <Button className="flex flex-row justify-center items-center w-6 h-6 absolute right-2">
              <SendIcon />
            </Button>
          </Form>
        </CardFooter>
      </Card>
    </div>
  );
}
